'use client';

import { useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import type { Message } from '@/types';

interface ChatWindowProps {
    messages: Message[];
    isLoading?: boolean;
    streamingContent?: string;
    streamingModel?: string;
    streamingReason?: string;
}

export default function ChatWindow({
    messages,
    isLoading,
    streamingContent,
    streamingModel,
    streamingReason
}: ChatWindowProps) {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, streamingContent]);

    if (messages.length === 0 && !isLoading) {
        return (
            <div className="flex-1 flex items-center justify-center p-8">
                <div className="text-center max-w-md">
                    <div className="text-6xl mb-6">🚀</div>
                    <h2 className="text-2xl font-bold gradient-text mb-3">
                        Welcome to SwitchAI
                    </h2>
                    <p style={{ color: 'var(--text-secondary)' }} className="mb-6">
                        Chat with multiple AI models through one interface.
                        Select a model or use Smart Route to automatically pick the best one.
                    </p>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                        <div
                            className="p-3 rounded-lg"
                            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
                        >
                            <div className="text-lg mb-1">⚡</div>
                            <div style={{ color: 'var(--text-primary)' }}>Smart Route</div>
                            <div style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>Auto-select best model</div>
                        </div>
                        <div
                            className="p-3 rounded-lg"
                            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
                        >
                            <div className="text-lg mb-1">🎯</div>
                            <div style={{ color: 'var(--text-primary)' }}>8 Models</div>
                            <div style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>GPT, Claude, Gemini & more</div>
                        </div>
                        <div
                            className="p-3 rounded-lg"
                            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
                        >
                            <div className="text-lg mb-1">💾</div>
                            <div style={{ color: 'var(--text-primary)' }}>History</div>
                            <div style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>All chats saved</div>
                        </div>
                        <div
                            className="p-3 rounded-lg"
                            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
                        >
                            <div className="text-lg mb-1">🏷️</div>
                            <div style={{ color: 'var(--text-primary)' }}>Tags</div>
                            <div style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>Organize your chats</div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="chat-window">
            {messages.map((message, index) => (
                <ChatMessage
                    key={message.id || index}
                    message={message}
                    isLatest={index === messages.length - 1}
                />
            ))}

            {/* Streaming message */}
            {streamingContent && (
                <ChatMessage
                    message={{
                        id: 'streaming',
                        chat_id: '',
                        role: 'assistant',
                        content: streamingContent,
                        model_used: streamingModel,
                        route_reason: streamingReason,
                        created_at: new Date().toISOString()
                    }}
                    isLatest
                />
            )}

            {/* Loading indicator */}
            {isLoading && !streamingContent && (
                <div className="message assistant">
                    <div
                        className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{ background: 'var(--bg-tertiary)' }}
                    >
                        🤖
                    </div>
                    <div className="loading-dots py-3">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            )}

            <div ref={messagesEndRef} />
        </div>
    );
}
