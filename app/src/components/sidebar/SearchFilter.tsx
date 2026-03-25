'use client';

import { useState } from 'react';
import { MODEL_CONFIG, MODEL_KEYS } from '@/lib/openrouter/models';
import type { Tag } from '@/types';

interface SearchFilterProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    tags: Tag[];
    selectedTag: string | null;
    onTagFilter: (tagId: string | null) => void;
    selectedModel: string | null;
    onModelFilter: (model: string | null) => void;
}

export default function SearchFilter({
    searchQuery,
    onSearchChange,
    tags,
    selectedTag,
    onTagFilter,
    selectedModel,
    onModelFilter
}: SearchFilterProps) {
    const [showFilters, setShowFilters] = useState(false);

    return (
        <div className="px-3 pb-3">
            {/* Search Input */}
            <div className="relative">
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="absolute left-3 top-1/2 -translate-y-1/2"
                    style={{ color: 'var(--text-tertiary)' }}
                >
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                </svg>
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search chats..."
                    className="input pl-10 pr-10"
                    style={{ fontSize: '0.8125rem' }}
                />
                {(searchQuery || selectedTag || selectedModel) && (
                    <button
                        onClick={() => {
                            onSearchChange('');
                            onTagFilter(null);
                            onModelFilter(null);
                        }}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                        style={{ color: 'var(--text-tertiary)' }}
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </div>

            {/* Filter Toggle */}
            <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-1 mt-2 text-xs"
                style={{ color: 'var(--text-tertiary)' }}
            >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46" />
                </svg>
                Filters
                {(selectedTag || selectedModel) && (
                    <span
                        className="w-4 h-4 rounded-full text-xs flex items-center justify-center"
                        style={{ background: 'var(--accent)', color: 'white' }}
                    >
                        {(selectedTag ? 1 : 0) + (selectedModel ? 1 : 0)}
                    </span>
                )}
                <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    style={{ transform: showFilters ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                >
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </button>

            {/* Filter Options */}
            {showFilters && (
                <div
                    className="mt-2 p-2 rounded-lg space-y-2"
                    style={{ background: 'var(--bg-tertiary)' }}
                >
                    {/* Tag Filter */}
                    {tags.length > 0 && (
                        <div>
                            <label
                                className="block text-xs font-medium mb-1"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                Tag
                            </label>
                            <select
                                value={selectedTag || ''}
                                onChange={(e) => onTagFilter(e.target.value || null)}
                                className="input"
                                style={{ fontSize: '0.8125rem', padding: '0.5rem' }}
                            >
                                <option value="">All tags</option>
                                {tags.map(tag => (
                                    <option key={tag.id} value={tag.id}>
                                        {tag.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    {/* Model Filter */}
                    <div>
                        <label
                            className="block text-xs font-medium mb-1"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            Model
                        </label>
                        <select
                            value={selectedModel || ''}
                            onChange={(e) => onModelFilter(e.target.value || null)}
                            className="input"
                            style={{ fontSize: '0.8125rem', padding: '0.5rem' }}
                        >
                            <option value="">All models</option>
                            <option value="smart-route">⚡ Smart Route</option>
                            {MODEL_KEYS.map(key => (
                                <option key={key} value={key}>
                                    {MODEL_CONFIG[key].icon} {MODEL_CONFIG[key].name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            )}
        </div>
    );
}
