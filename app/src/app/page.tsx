'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import Sidebar from '@/components/sidebar/Sidebar';
import ModelSelector from '@/components/chat/ModelSelector';
import ChatWindow from '@/components/chat/ChatWindow';
import ChatInput from '@/components/chat/ChatInput';
import TagInput from '@/components/tags/TagInput';
import type { Chat, Message, Tag } from '@/types';

export default function ChatPage() {
  const router = useRouter();
  const supabase = createClient();

  // State
  const [user, setUser] = useState<any>(null);
  const [chats, setChats] = useState<Chat[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [currentChat, setCurrentChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedModel, setSelectedModel] = useState('smart-route');
  const [isSmartRoute, setIsSmartRoute] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const [streamingModel, setStreamingModel] = useState('');
  const [streamingReason, setStreamingReason] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTag, setFilterTag] = useState<string | null>(null);
  const [filterModel, setFilterModel] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Check for mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarCollapsed(true);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Fetch user on mount
  // Fetch user (Disabled redirect for "no-login" mode)
  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUser(user);
      } else {
        // Use a default "guest" user object for development if null
        setUser({ id: '2d9228b2-234c-471d-bd66-7250cd737991', email: 'hemanthmuchu@gmail.com' });
      }
    };
    getUser();
  }, [supabase.auth]);

  // Fetch chats
  const fetchChats = useCallback(async () => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('search', searchQuery);
    if (filterModel) params.set('model', filterModel);

    const res = await fetch(`/api/chats?${params}`);
    if (res.ok) {
      let data = await res.json();

      // Client-side tag filtering
      if (filterTag) {
        data = data.filter((chat: Chat) =>
          chat.tags?.some((t: any) => t.id === filterTag)
        );
      }

      setChats(data);
    }
  }, [searchQuery, filterModel, filterTag]);

  // Fetch tags
  const fetchTags = async () => {
    const res = await fetch('/api/tags');
    if (res.ok) {
      const data = await res.json();
      setTags(data);
    }
  };

  useEffect(() => {
    if (user) {
      fetchChats();
      fetchTags();
    }
  }, [user, fetchChats]);

  // Fetch chat messages
  const fetchChatMessages = async (chatId: string) => {
    const res = await fetch(`/api/chats/${chatId}`);
    if (res.ok) {
      const data = await res.json();
      setCurrentChat(data);
      setMessages(data.messages || []);
      setSelectedModel(data.model || 'smart-route');
      setIsSmartRoute(data.is_smart_route || data.model === 'smart-route');
    }
  };

  // Create new chat
  const handleNewChat = async () => {
    const res = await fetch('/api/chats', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: selectedModel,
        isSmartRoute: isSmartRoute
      })
    });

    if (res.ok) {
      const chat = await res.json();
      setCurrentChat(chat);
      setMessages([]);
      fetchChats();
      // Close sidebar on mobile after creating new chat
      if (isMobile) {
        setSidebarCollapsed(true);
      }
    }
  };

  // Select chat
  const handleSelectChat = (chatId: string) => {
    fetchChatMessages(chatId);
    // Close sidebar on mobile after selecting chat
    if (isMobile) {
      setSidebarCollapsed(true);
    }
  };

  // Delete chat
  const handleDeleteChat = async (chatId: string) => {
    if (!confirm('Are you sure you want to delete this chat?')) return;

    const res = await fetch(`/api/chats/${chatId}`, { method: 'DELETE' });
    if (res.ok) {
      if (currentChat?.id === chatId) {
        setCurrentChat(null);
        setMessages([]);
      }
      fetchChats();
    }
  };

  // Send message
  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    // Create chat if none exists
    let chatId = currentChat?.id;
    if (!chatId) {
      const res = await fetch('/api/chats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: selectedModel,
          isSmartRoute: isSmartRoute
        })
      });
      if (res.ok) {
        const chat = await res.json();
        chatId = chat.id;
        setCurrentChat(chat);
      } else {
        return;
      }
    }

    // Add user message locally
    const userMessage: Message = {
      id: `temp-${Date.now()}`,
      chat_id: chatId!,
      role: 'user',
      content,
      created_at: new Date().toISOString()
    };
    setMessages(prev => [...prev, userMessage]);

    // Save user message to database
    await fetch(`/api/chats/${chatId}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role: 'user', content })
    });

    // Start streaming
    setIsLoading(true);
    setStreamingContent('');
    setStreamingModel('');
    setStreamingReason('');

    try {
      const allMessages = [...messages, userMessage].map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chatId,
          messages: allMessages,
          model: selectedModel,
          isSmartRoute: isSmartRoute
        })
      });

      if (!res.ok) {
        throw new Error('Failed to get response');
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error('No reader');

      const decoder = new TextDecoder();
      let fullContent = '';
      let modelUsed = selectedModel;
      let routeReason = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') continue;

            try {
              const parsed = JSON.parse(data);

              if (parsed.type === 'route_info') {
                modelUsed = parsed.model;
                setStreamingModel(parsed.model);
                setStreamingReason(parsed.reason);
                routeReason = parsed.reason;
              } else if (parsed.type === 'content') {
                fullContent += parsed.content;
                setStreamingContent(fullContent);
              }
            } catch {
              // Skip malformed JSON
            }
          }
        }
      }

      // Save assistant message
      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        chat_id: chatId!,
        role: 'assistant',
        content: fullContent,
        model_used: modelUsed,
        route_reason: routeReason || undefined,
        created_at: new Date().toISOString()
      };

      setMessages(prev => [...prev, assistantMessage]);

      await fetch(`/api/chats/${chatId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: 'assistant',
          content: fullContent,
          model_used: modelUsed,
          route_reason: routeReason || null
        })
      });

      fetchChats();
    } catch (error) {
      console.error('Error sending message:', error);
      // Add error message
      setMessages(prev => [...prev, {
        id: `error-${Date.now()}`,
        chat_id: chatId!,
        role: 'assistant',
        content: 'Sorry, there was an error processing your request. Please try again.',
        created_at: new Date().toISOString()
      }]);
    } finally {
      setIsLoading(false);
      setStreamingContent('');
      setStreamingModel('');
      setStreamingReason('');
    }
  };

  // Tag management
  const handleAddTag = async (tagId: string) => {
    if (!currentChat) return;

    await fetch('/api/chat-tags', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chatId: currentChat.id, tagId })
    });

    fetchChatMessages(currentChat.id);
    fetchChats();
  };

  const handleRemoveTag = async (tagId: string) => {
    if (!currentChat) return;

    await fetch('/api/chat-tags', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chatId: currentChat.id, tagId })
    });

    fetchChatMessages(currentChat.id);
    fetchChats();
  };

  const handleCreateTag = async (name: string, color: string): Promise<Tag | null> => {
    const res = await fetch('/api/tags', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, color })
    });

    if (res.ok) {
      const tag = await res.json();
      fetchTags();
      return tag;
    }
    return null;
  };

  // Toggle sidebar
  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Overlay for mobile */}
      {isMobile && !sidebarCollapsed && (
        <div
          className="sidebar-overlay visible"
          onClick={() => setSidebarCollapsed(true)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        chats={chats}
        tags={tags}
        currentChatId={currentChat?.id}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onDeleteChat={handleDeleteChat}
        onSearch={setSearchQuery}
        onFilterTag={setFilterTag}
        onFilterModel={setFilterModel}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={toggleSidebar}
      />

      {/* Main Content */}
      <div className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {/* Mobile menu button */}
        {sidebarCollapsed && (
          <button
            onClick={toggleSidebar}
            className="mobile-menu-btn"
            aria-label="Open menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        )}

        {/* Model Selector */}
        <ModelSelector
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
          isSmartRoute={isSmartRoute}
          onSmartRouteChange={setIsSmartRoute}
        />

        {/* Chat Header with Tags (when chat is selected) */}
        {currentChat && (
          <div
            className="flex items-center justify-between px-4 py-2"
            style={{
              background: 'var(--bg-secondary)',
              borderBottom: '1px solid var(--border-color)'
            }}
          >
            <h2
              className="font-medium truncate flex-1 mr-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {currentChat.title}
            </h2>
            <TagInput
              tags={tags}
              chatTags={currentChat.tags || []}
              onAddTag={handleAddTag}
              onRemoveTag={handleRemoveTag}
              onCreateTag={handleCreateTag}
            />
          </div>
        )}

        {/* Chat Window */}
        <ChatWindow
          messages={messages}
          isLoading={isLoading}
          streamingContent={streamingContent}
          streamingModel={streamingModel}
          streamingReason={streamingReason}
        />

        {/* Chat Input */}
        <ChatInput
          onSend={handleSendMessage}
          disabled={isLoading}
          placeholder={
            isSmartRoute
              ? "Type your message... Smart Route will pick the best model"
              : `Chat with ${selectedModel}...`
          }
        />
      </div>
    </div>
  );
}
