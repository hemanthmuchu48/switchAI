'use client';

import { useState, useRef, useEffect } from 'react';
import { getRandomTagColor } from '@/lib/utils/helpers';
import type { Tag } from '@/types';

interface TagInputProps {
    tags: Tag[];
    chatTags: Tag[];
    onAddTag: (tagId: string) => void;
    onRemoveTag: (tagId: string) => void;
    onCreateTag: (name: string, color: string) => Promise<Tag | null>;
}

export default function TagInput({
    tags,
    chatTags,
    onAddTag,
    onRemoveTag,
    onCreateTag
}: TagInputProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [isCreating, setIsCreating] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Filter tags that are not already added
    const availableTags = tags.filter(
        tag => !chatTags.some(ct => ct.id === tag.id)
    );

    // Filter by search
    const filteredTags = availableTags.filter(
        tag => tag.name.toLowerCase().includes(inputValue.toLowerCase())
    );

    // Check if we can create a new tag
    const canCreate = inputValue.trim() &&
        !tags.some(t => t.name.toLowerCase() === inputValue.toLowerCase().trim());

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleCreateTag = async () => {
        if (!canCreate || isCreating) return;

        setIsCreating(true);
        const newTag = await onCreateTag(inputValue.trim(), getRandomTagColor());
        setIsCreating(false);

        if (newTag) {
            onAddTag(newTag.id);
            setInputValue('');
            setIsOpen(false);
        }
    };

    return (
        <div className="relative" ref={dropdownRef}>
            {/* Display current tags */}
            <div className="flex flex-wrap gap-1 mb-2">
                {chatTags.map(tag => (
                    <span
                        key={tag.id}
                        className="tag-chip group cursor-pointer"
                        style={{ background: tag.color }}
                        onClick={() => onRemoveTag(tag.id)}
                    >
                        {tag.name}
                        <span className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity">×</span>
                    </span>
                ))}
            </div>

            {/* Add tag button/input */}
            <button
                onClick={() => {
                    setIsOpen(true);
                    setTimeout(() => inputRef.current?.focus(), 100);
                }}
                className="btn btn-ghost text-xs"
                style={{ padding: '0.25rem 0.5rem' }}
            >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12h14" />
                </svg>
                Add tag
            </button>

            {/* Dropdown */}
            {isOpen && (
                <div
                    className="absolute z-50 w-48 mt-1 p-2 rounded-lg shadow-lg"
                    style={{
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-color)',
                        boxShadow: '0 10px 40px var(--shadow-color)'
                    }}
                >
                    <input
                        ref={inputRef}
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Search or create..."
                        className="input mb-2"
                        style={{ fontSize: '0.8125rem', padding: '0.5rem' }}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && canCreate) {
                                handleCreateTag();
                            }
                        }}
                    />

                    <div className="max-h-32 overflow-y-auto">
                        {filteredTags.map(tag => (
                            <button
                                key={tag.id}
                                onClick={() => {
                                    onAddTag(tag.id);
                                    setInputValue('');
                                    setIsOpen(false);
                                }}
                                className="w-full flex items-center gap-2 p-2 rounded hover:bg-white/5 text-left"
                            >
                                <span
                                    className="w-3 h-3 rounded-full"
                                    style={{ background: tag.color }}
                                />
                                <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
                                    {tag.name}
                                </span>
                            </button>
                        ))}

                        {canCreate && (
                            <button
                                onClick={handleCreateTag}
                                disabled={isCreating}
                                className="w-full flex items-center gap-2 p-2 rounded hover:bg-white/5 text-left"
                                style={{ borderTop: filteredTags.length ? '1px solid var(--border-color)' : 'none' }}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M12 5v14M5 12h14" />
                                </svg>
                                <span className="text-sm" style={{ color: 'var(--primary-400)' }}>
                                    Create "{inputValue.trim()}"
                                </span>
                            </button>
                        )}

                        {filteredTags.length === 0 && !canCreate && (
                            <p className="text-xs text-center p-2" style={{ color: 'var(--text-tertiary)' }}>
                                No matching tags
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
