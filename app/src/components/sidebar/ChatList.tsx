'use client';

import { formatRelativeTime } from '@/lib/utils/date';
import { MODEL_CONFIG, type ModelKey } from '@/lib/openrouter/models';
import type { Chat } from '@/types';

interface ChatListProps {
    chats: Chat[];
    currentChatId?: string;
    onSelectChat: (chatId: string) => void;
    onDeleteChat: (chatId: string) => void;
}

export default function ChatList({
    chats,
    currentChatId,
    onSelectChat,
    onDeleteChat
}: ChatListProps) {
    if (chats.length === 0) {
        return (
            <div className="p-4 text-center" style={{ color: 'var(--text-tertiary)' }}>
                <p className="text-sm">No chats yet</p>
                <p className="text-xs mt-1">Start a new conversation!</p>
            </div>
        );
    }

    // Group chats by date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const lastWeek = new Date(today);
    lastWeek.setDate(lastWeek.getDate() - 7);

    const groupedChats = {
        today: [] as Chat[],
        yesterday: [] as Chat[],
        lastWeek: [] as Chat[],
        older: [] as Chat[]
    };

    chats.forEach(chat => {
        const chatDate = new Date(chat.updated_at || chat.created_at);
        chatDate.setHours(0, 0, 0, 0);

        if (chatDate.getTime() >= today.getTime()) {
            groupedChats.today.push(chat);
        } else if (chatDate.getTime() >= yesterday.getTime()) {
            groupedChats.yesterday.push(chat);
        } else if (chatDate.getTime() >= lastWeek.getTime()) {
            groupedChats.lastWeek.push(chat);
        } else {
            groupedChats.older.push(chat);
        }
    });

    const ChatGroup = ({ title, items }: { title: string; items: Chat[] }) => {
        if (items.length === 0) return null;

        return (
            <div className="mb-3">
                <div
                    className="px-3 py-1 text-xs font-medium uppercase"
                    style={{ color: 'var(--text-tertiary)' }}
                >
                    {title}
                </div>
                {items.map(chat => (
                    <ChatItem
                        key={chat.id}
                        chat={chat}
                        isActive={chat.id === currentChatId}
                        onSelect={() => onSelectChat(chat.id)}
                        onDelete={() => onDeleteChat(chat.id)}
                    />
                ))}
            </div>
        );
    };

    return (
        <div className="p-2">
            <ChatGroup title="Today" items={groupedChats.today} />
            <ChatGroup title="Yesterday" items={groupedChats.yesterday} />
            <ChatGroup title="Last 7 days" items={groupedChats.lastWeek} />
            <ChatGroup title="Older" items={groupedChats.older} />
        </div>
    );
}

interface ChatItemProps {
    chat: Chat;
    isActive: boolean;
    onSelect: () => void;
    onDelete: () => void;
}

function ChatItem({ chat, isActive, onSelect, onDelete }: ChatItemProps) {
    const modelConfig = chat.model !== 'smart-route'
        ? MODEL_CONFIG[chat.model as ModelKey]
        : null;

    return (
        <div
            className={`chat-item group relative ${isActive ? 'active' : ''}`}
            onClick={onSelect}
        >
            <div className="flex items-center gap-2">
                {/* Model indicator */}
                <span
                    className="w-5 h-5 rounded flex items-center justify-center text-xs"
                    style={{
                        background: chat.is_smart_route
                            ? 'linear-gradient(135deg, var(--primary-500), var(--primary-600))'
                            : modelConfig?.color || 'var(--bg-tertiary)'
                    }}
                >
                    {chat.is_smart_route ? '⚡' : modelConfig?.icon || '💬'}
                </span>

                <span
                    className="flex-1 truncate text-sm"
                    style={{ color: 'var(--text-primary)' }}
                >
                    {chat.title}
                </span>
            </div>

            {/* Tags */}
            {chat.tags && chat.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-1 ml-7">
                    {chat.tags.slice(0, 3).map((tag: any) => (
                        <span
                            key={tag.id}
                            className="tag-chip"
                            style={{ background: tag.color, fontSize: '0.625rem', padding: '0 0.375rem' }}
                        >
                            {tag.name}
                        </span>
                    ))}
                    {chat.tags.length > 3 && (
                        <span
                            className="text-xs"
                            style={{ color: 'var(--text-tertiary)' }}
                        >
                            +{chat.tags.length - 3}
                        </span>
                    )}
                </div>
            )}

            {/* Time and delete button */}
            <div className="flex items-center justify-between mt-1 ml-7">
                <span
                    className="text-xs"
                    style={{ color: 'var(--text-tertiary)' }}
                >
                    {formatRelativeTime(chat.updated_at || chat.created_at)}
                </span>

                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete();
                    }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-red-500/20"
                    style={{ color: '#ef4444' }}
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
