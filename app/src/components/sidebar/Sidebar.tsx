'use client';

import { useState } from 'react';
import ChatList from './ChatList';
import SearchFilter from './SearchFilter';
import ThemeToggle from '../ui/ThemeToggle';
import type { Chat, Tag } from '@/types';

interface SidebarProps {
    chats: Chat[];
    tags: Tag[];
    currentChatId?: string;
    onNewChat: () => void;
    onSelectChat: (chatId: string) => void;
    onDeleteChat: (chatId: string) => void;
    onSearch: (query: string) => void;
    onFilterTag: (tagId: string | null) => void;
    onFilterModel: (model: string | null) => void;
    isCollapsed?: boolean;
    onToggleCollapse?: () => void;
}

export default function Sidebar({
    chats,
    tags,
    currentChatId,
    onNewChat,
    onSelectChat,
    onDeleteChat,
    onSearch,
    onFilterTag,
    onFilterModel,
    isCollapsed,
    onToggleCollapse
}: SidebarProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTag, setSelectedTag] = useState<string | null>(null);
    const [selectedModel, setSelectedModel] = useState<string | null>(null);

    const handleSearch = (query: string) => {
        setSearchQuery(query);
        onSearch(query);
    };

    const handleTagFilter = (tagId: string | null) => {
        setSelectedTag(tagId);
        onFilterTag(tagId);
    };

    const handleModelFilter = (model: string | null) => {
        setSelectedModel(model);
        onFilterModel(model);
    };

    return (
        <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
            {/* Header */}
            <div
                className="flex items-center justify-between p-4"
                style={{ borderBottom: '1px solid var(--border-color)' }}
            >
                <div className="flex items-center gap-2">
                    <span className="text-xl">✦</span>
                    <h1 className="font-semibold" style={{ color: 'var(--text-primary)' }}>SwitchAI</h1>
                </div>
                {onToggleCollapse && (
                    <button
                        onClick={onToggleCollapse}
                        className="sidebar-btn"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M15 18l-6-6 6-6" />
                        </svg>
                    </button>
                )}
            </div>

            {/* New Chat Button */}
            <div className="p-3">
                <button
                    onClick={onNewChat}
                    className="new-chat-btn"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                    New Chat
                </button>
            </div>

            {/* Search & Filters */}
            <SearchFilter
                searchQuery={searchQuery}
                onSearchChange={handleSearch}
                tags={tags}
                selectedTag={selectedTag}
                onTagFilter={handleTagFilter}
                selectedModel={selectedModel}
                onModelFilter={handleModelFilter}
            />

            {/* Chat List */}
            <div className="flex-1 overflow-y-auto">
                <ChatList
                    chats={chats}
                    currentChatId={currentChatId}
                    onSelectChat={onSelectChat}
                    onDeleteChat={onDeleteChat}
                />
            </div>

            {/* Footer */}
            <div
                className="p-3 flex items-center justify-between gap-2"
                style={{ borderTop: '1px solid var(--border-color)' }}
            >
                <div className="flex-1"></div>
                <ThemeToggle />
            </div>
        </div>
    );
}
