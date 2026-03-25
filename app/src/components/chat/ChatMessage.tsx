'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { MODEL_CONFIG, type ModelKey } from '@/lib/openrouter/models';
import type { Message } from '@/types';

interface ChatMessageProps {
    message: Message;
    isLatest?: boolean;
}

export default function ChatMessage({ message, isLatest }: ChatMessageProps) {
    const [copied, setCopied] = useState(false);
    const isUser = message.role === 'user';

    const modelConfig = message.model_used && message.model_used !== 'smart-route'
        ? MODEL_CONFIG[message.model_used as ModelKey]
        : null;

    const copyToClipboard = async (text: string) => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className={`message ${isUser ? 'user' : 'assistant'}`}>
            {/* Avatar */}
            <div
                className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
                style={{
                    background: isUser
                        ? 'var(--text-primary)'
                        : modelConfig?.color || 'var(--bg-tertiary)',
                    color: isUser ? 'var(--bg-primary)' : 'white'
                }}
            >
                {isUser ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                ) : (
                    <span className="text-xs">{modelConfig?.icon || '✦'}</span>
                )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
                {/* Model Info & Route Reason */}
                {!isUser && modelConfig && (
                    <div className="flex items-center gap-2 mb-2">
                        <span
                            className="text-xs font-medium px-2 py-0.5 rounded"
                            style={{
                                background: modelConfig.color + '20',
                                color: modelConfig.color
                            }}
                        >
                            {modelConfig.name}
                        </span>
                    </div>
                )}

                {/* Smart Route Reason */}
                {!isUser && message.route_reason && (
                    <div className="route-reason">
                        <span>⚡</span>
                        <span>{message.route_reason}</span>
                    </div>
                )}

                {/* Message Content */}
                {isUser ? (
                    <p style={{ color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>
                        {message.content}
                    </p>
                ) : (
                    <div className="markdown-content">
                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            rehypePlugins={[rehypeHighlight]}
                            components={{
                                // Headings with proper spacing
                                h1: ({ children }) => (
                                    <h1 className="text-2xl font-bold mt-6 mb-3 pb-2" style={{ borderBottom: '1px solid var(--border-color)' }}>
                                        {children}
                                    </h1>
                                ),
                                h2: ({ children }) => (
                                    <h2 className="text-xl font-bold mt-5 mb-2">
                                        {children}
                                    </h2>
                                ),
                                h3: ({ children }) => (
                                    <h3 className="text-lg font-semibold mt-4 mb-2">
                                        {children}
                                    </h3>
                                ),
                                h4: ({ children }) => (
                                    <h4 className="text-base font-semibold mt-3 mb-1">
                                        {children}
                                    </h4>
                                ),
                                // Paragraphs with proper spacing
                                p: ({ children }) => (
                                    <p className="mb-4 leading-relaxed" style={{ lineHeight: '1.75' }}>
                                        {children}
                                    </p>
                                ),
                                // Strong/Bold text
                                strong: ({ children }) => (
                                    <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                                        {children}
                                    </strong>
                                ),
                                // Emphasis/Italic text
                                em: ({ children }) => (
                                    <em className="italic" style={{ color: 'var(--text-secondary)' }}>
                                        {children}
                                    </em>
                                ),
                                // Unordered lists
                                ul: ({ children }) => (
                                    <ul className="mb-4 ml-1 space-y-2">
                                        {children}
                                    </ul>
                                ),
                                // Ordered lists
                                ol: ({ children }) => (
                                    <ol className="mb-4 ml-1 space-y-2 list-decimal list-inside">
                                        {children}
                                    </ol>
                                ),
                                // List items with bullets
                                li: ({ children }) => (
                                    <li className="flex items-start gap-2" style={{ lineHeight: '1.6' }}>
                                        <span style={{ color: 'var(--text-tertiary)', marginTop: '0.375rem', flexShrink: 0 }}>•</span>
                                        <span className="flex-1">{children}</span>
                                    </li>
                                ),
                                blockquote: ({ children }) => (
                                    <blockquote
                                        className="my-4 pl-4 py-2 italic"
                                        style={{
                                            borderLeft: '3px solid var(--border-hover)',
                                            background: 'var(--bg-tertiary)',
                                            borderRadius: '0 0.5rem 0.5rem 0'
                                        }}
                                    >
                                        {children}
                                    </blockquote>
                                ),
                                // Inline code
                                code: ({ className, children, ...props }) => {
                                    const isInline = !className;
                                    if (isInline) {
                                        return (
                                            <code
                                                className="px-1.5 py-0.5 rounded text-sm font-mono"
                                                style={{
                                                    background: 'var(--bg-tertiary)',
                                                    color: 'var(--text-primary)'
                                                }}
                                                {...props}
                                            >
                                                {children}
                                            </code>
                                        );
                                    }
                                    return (
                                        <code className={className} {...props}>
                                            {children}
                                        </code>
                                    );
                                },
                                // Code blocks with copy button
                                pre: ({ children }) => {
                                    const codeContent = children?.toString() || '';
                                    return (
                                        <div className="relative my-4 group">
                                            <div
                                                className="flex items-center justify-between px-4 py-2 rounded-t-lg"
                                                style={{
                                                    background: 'var(--bg-tertiary)',
                                                    borderBottom: '1px solid var(--border-color)'
                                                }}
                                            >
                                                <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                                                    Code
                                                </span>
                                                <button
                                                    onClick={() => {
                                                        const code = document.querySelector('pre code')?.textContent || '';
                                                        copyToClipboard(code);
                                                    }}
                                                    className="text-xs px-2 py-1 rounded transition-all"
                                                    style={{
                                                        background: 'var(--bg-secondary)',
                                                        color: 'var(--text-secondary)'
                                                    }}
                                                >
                                                    {copied ? '✓ Copied!' : 'Copy'}
                                                </button>
                                            </div>
                                            <pre
                                                className="p-4 overflow-x-auto rounded-b-lg"
                                                style={{
                                                    background: 'var(--bg-tertiary)',
                                                    margin: 0
                                                }}
                                            >
                                                {children}
                                            </pre>
                                        </div>
                                    );
                                },
                                // Links
                                a: ({ href, children }) => (
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="underline hover:opacity-70 transition-opacity"
                                        style={{ color: 'var(--text-primary)', textUnderlineOffset: '2px' }}
                                    >
                                        {children}
                                    </a>
                                ),
                                // Horizontal rule
                                hr: () => (
                                    <hr className="my-6" style={{ borderColor: 'var(--border-color)' }} />
                                ),
                                // Tables
                                table: ({ children }) => (
                                    <div className="my-4 overflow-x-auto">
                                        <table
                                            className="w-full text-sm"
                                            style={{ borderCollapse: 'collapse' }}
                                        >
                                            {children}
                                        </table>
                                    </div>
                                ),
                                thead: ({ children }) => (
                                    <thead style={{ background: 'var(--bg-tertiary)' }}>
                                        {children}
                                    </thead>
                                ),
                                th: ({ children }) => (
                                    <th
                                        className="px-4 py-2 text-left font-semibold"
                                        style={{ border: '1px solid var(--border-color)' }}
                                    >
                                        {children}
                                    </th>
                                ),
                                td: ({ children }) => (
                                    <td
                                        className="px-4 py-2"
                                        style={{ border: '1px solid var(--border-color)' }}
                                    >
                                        {children}
                                    </td>
                                ),
                            }}
                        >
                            {message.content}
                        </ReactMarkdown>
                    </div>
                )}

                {/* Copy button for the whole message */}
                {!isUser && (
                    <div className="flex items-center gap-2 mt-3 pt-2" style={{ borderTop: '1px solid var(--border-color)' }}>
                        <button
                            onClick={() => copyToClipboard(message.content)}
                            className="flex items-center gap-1 text-xs px-2 py-1 rounded transition-all hover:bg-white/5"
                            style={{ color: 'var(--text-tertiary)' }}
                        >
                            {copied ? (
                                <>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M20 6L9 17l-5-5" />
                                    </svg>
                                    Copied!
                                </>
                            ) : (
                                <>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="9" y="9" width="13" height="13" rx="2" />
                                        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                                    </svg>
                                    Copy response
                                </>
                            )}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
