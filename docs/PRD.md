# SwitchAI - Product Requirements Document (PRD)

**Version:** 1.0  
**Date:** February 4, 2026  
**Tagline:** "Always the right AI"

---

## 📋 Table of Contents

1. [Executive Summary](#executive-summary)
2. [Product Vision](#product-vision)
3. [Target Users](#target-users)
4. [Feature Specifications](#feature-specifications)
5. [User Stories](#user-stories)
6. [Technical Architecture](#technical-architecture)
7. [Database Schema](#database-schema)
8. [API Integration](#api-integration)
9. [UI/UX Design](#uiux-design)
10. [Development Plan](#development-plan)
11. [Security Considerations](#security-considerations)
12. [Success Metrics](#success-metrics)

---

## 1. Executive Summary

**SwitchAI** is a unified AI chat platform that allows users to seamlessly interact with multiple Large Language Models (LLMs) through a single, elegant interface. The platform features an innovative **Smart Routing** system that automatically selects the most appropriate AI model based on the user's query, ensuring optimal responses for every use case.

### Key Value Propositions

- **Multi-Model Access**: One platform to access GPT-5.2, Gemini 3, DeepSeek, Grok, Claude, and Perplexity
- **Smart Routing**: AI-powered model selection for optimal responses
- **Unified History**: All conversations stored and searchable in one place
- **Organization**: Tag and filter system for easy conversation management

---

## 2. Product Vision

### Vision Statement
To be the ultimate AI assistant hub where users never have to choose between AI models – the right AI is always just a message away.

### Goals
1. Simplify access to multiple AI models through one interface
2. Reduce friction in model selection through intelligent routing
3. Provide enterprise-grade conversation management and search
4. Deliver a premium, modern user experience

---

## 3. Target Users

### Primary Users
- **Power Users**: Professionals who use multiple AI models daily
- **Developers**: Engineers needing different models for different tasks
- **Researchers**: Academics comparing model outputs
- **Content Creators**: Writers leveraging specialized AI capabilities

### User Personas

#### Persona 1: Alex the Developer
- Uses AI for code generation, debugging, and documentation
- Needs quick access to specialized coding models
- Values organized chat history for project reference

#### Persona 2: Maya the Researcher
- Compares responses across different models
- Needs comprehensive search and tagging
- Values accuracy over speed

#### Persona 3: Jordan the Content Creator
- Uses AI for creative writing and brainstorming
- Needs different models for different content types
- Values the Smart Route feature for automatic selection

---

## 4. Feature Specifications

### 4.1 Chat Interface

| Feature | Description | Priority |
|---------|-------------|----------|
| Message Input | Auto-expanding textarea with send button | P0 |
| Message Display | Chat bubbles with clear user/AI distinction | P0 |
| Markdown Rendering | Full markdown support including code blocks | P0 |
| Code Highlighting | Syntax highlighting for code snippets | P1 |
| Copy Response | One-click copy for AI responses | P1 |
| Regenerate | Re-generate last response option | P2 |
| Stop Generation | Abort ongoing response generation | P1 |

### 4.2 Model Selection

| Model | OpenRouter Model ID | Specialty |
|-------|---------------------|-----------|
| GPT-5.2 | `openai/gpt-5.2` | Advanced reasoning, complex tasks |
| Gemini 3 Pro | `google/gemini-3-pro` | Multimodal, deep analysis |
| Gemini 3 Fast | `google/gemini-3-flash` | Quick responses, efficiency |
| DeepSeek | `deepseek/deepseek-v3` | Code generation, technical tasks |
| Grok | `x-ai/grok-3` | Real-time info, conversational |
| Claude Opus 4.5 | `anthropic/claude-opus-4.5` | Long-form content, creative writing |
| Claude Sonnet 4.5 | `anthropic/claude-sonnet-4.5` | Balanced performance, coding |
| Perplexity | `perplexity/sonar-pro` | Research, fact-finding with citations |

**Note:** Model IDs are placeholders and should be updated based on actual OpenRouter availability at implementation time.

### 4.3 Smart Route Feature

#### Router Logic Flow
```
User Message → Router LLM Analysis → Model Selection → Execute Query → Display Response
```

#### Router Prompt Template
```
You are SwitchAI's intelligent router. Analyze the user's request and select
the most appropriate model based on these specializations:

- GPT-5.2: Advanced reasoning, complex analytical tasks, nuanced discussions
- Gemini 3 Pro: Multimodal tasks, deep analysis, comprehensive research
- Gemini 3 Fast: Quick Q&A, simple tasks, efficiency-focused requests
- DeepSeek: Code generation, debugging, technical/programming tasks
- Grok: Current events, real-time information, casual conversation
- Claude Opus 4.5: Long-form content, creative writing, detailed explanations
- Claude Sonnet 4.5: Balanced tasks, coding with explanation, general purpose
- Perplexity: Research queries, fact-finding, citation-needed responses

User Request: {user_message}

Respond in JSON format:
{
  "selected_model": "model_name",
  "reason": "Brief explanation of why this model was chosen"
}
```

#### Router Model Options
- Primary: `anthropic/claude-haiku` (cost-effective, fast)
- Fallback: `openai/gpt-3.5-turbo` (widely available)

### 4.4 Chat History Sidebar

| Feature | Description | Priority |
|---------|-------------|----------|
| Chat List | Scrollable list of all chats | P0 |
| Chat Titles | Auto-generated from first message | P0 |
| Timestamps | Relative time display (e.g., "2 hours ago") | P0 |
| Quick Actions | Continue, rename, delete chats | P1 |
| New Chat Button | Prominent button to start new chat | P0 |
| Collapse Sidebar | Toggle sidebar visibility | P2 |

### 4.5 Tagging System

| Feature | Description | Priority |
|---------|-------------|----------|
| Add Tags | Click to add tags to any chat | P1 |
| Autocomplete | Suggest existing tags while typing | P1 |
| Tag Colors | Automatic color assignment per tag | P1 |
| Tag Management | Create, edit, delete tags | P2 |
| Visual Display | Tags shown as chips on chat items | P1 |

### 4.6 Search & Filter

| Feature | Description | Priority |
|---------|-------------|----------|
| Keyword Search | Full-text search across messages | P1 |
| Tag Filter | Filter by one or more tags | P1 |
| Model Filter | Filter by model used | P1 |
| Date Range | Filter by date range | P2 |
| Real-time Results | Instant search as you type | P1 |

---

## 5. User Stories

### Authentication
- **US-001**: As a user, I want to sign up with email so I can create my account
- **US-002**: As a user, I want to log in so I can access my chats
- **US-003**: As a user, I want to log out so I can secure my account
- **US-004**: As a user, I want to reset my password if I forget it

### Chat
- **US-101**: As a user, I want to start a new chat so I can ask questions
- **US-102**: As a user, I want to see my message and AI response clearly
- **US-103**: As a user, I want to send messages by pressing Enter
- **US-104**: As a user, I want to see formatted code in responses
- **US-105**: As a user, I want to copy AI responses to clipboard

### Model Selection
- **US-201**: As a user, I want to select a specific model before chatting
- **US-202**: As a user, I want to switch models mid-conversation
- **US-203**: As a user, I want to see which model is currently active
- **US-204**: As a user, I want to use Smart Route for automatic selection
- **US-205**: As a user, I want to see why Smart Route chose a particular model

### Chat Management
- **US-301**: As a user, I want to see all my previous chats in a sidebar
- **US-302**: As a user, I want to continue a previous conversation
- **US-303**: As a user, I want to delete a chat I no longer need
- **US-304**: As a user, I want to rename a chat for better organization

### Tagging
- **US-401**: As a user, I want to add tags to organize my chats
- **US-402**: As a user, I want to see existing tags suggested as I type
- **US-403**: As a user, I want each tag to have a unique color
- **US-404**: As a user, I want to remove tags from a chat

### Search
- **US-501**: As a user, I want to search my chats by keyword
- **US-502**: As a user, I want to filter chats by tag
- **US-503**: As a user, I want to filter chats by model used
- **US-504**: As a user, I want instant search results as I type

### Theming
- **US-601**: As a user, I want to toggle between light and dark mode
- **US-602**: As a user, I want my theme preference to persist

---

## 6. Technical Architecture

### 6.1 Technology Stack

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND                                  │
│    Next.js 14 (App Router) + React 18 + TypeScript             │
│    Styling: CSS Modules / Tailwind CSS                          │
│    State: React Context + Hooks                                 │
│    Markdown: react-markdown + rehype-highlight                  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      API LAYER                                   │
│    Next.js API Routes (App Router)                              │
│    OpenRouter SDK for LLM calls                                 │
│    Supabase Client for database                                 │
└─────────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┴───────────────┐
              ▼                               ▼
┌──────────────────────────┐    ┌──────────────────────────┐
│      OPENROUTER          │    │       SUPABASE           │
│  LLM API Gateway         │    │  PostgreSQL Database     │
│  - Multi-model access    │    │  - User management       │
│  - Unified billing       │    │  - Chat storage          │
│  - Model switching       │    │  - Full-text search      │
└──────────────────────────┘    │  - Authentication        │
                                └──────────────────────────┘
```

### 6.2 Folder Structure

```
switchai/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Landing/redirect
│   ├── globals.css             # Global styles
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── signup/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   ├── (chat)/
│   │   ├── layout.tsx          # Chat layout with sidebar
│   │   ├── page.tsx            # New chat page
│   │   └── [chatId]/
│   │       └── page.tsx        # Existing chat page
│   └── api/
│       ├── chat/
│       │   └── route.ts        # Chat completion API
│       ├── smart-route/
│       │   └── route.ts        # Smart routing API
│       ├── chats/
│       │   └── route.ts        # CRUD for chats
│       └── tags/
│           └── route.ts        # CRUD for tags
├── components/
│   ├── chat/
│   │   ├── ChatMessage.tsx
│   │   ├── ChatInput.tsx
│   │   ├── ChatWindow.tsx
│   │   └── ModelSelector.tsx
│   ├── sidebar/
│   │   ├── Sidebar.tsx
│   │   ├── ChatList.tsx
│   │   ├── ChatItem.tsx
│   │   └── SearchFilter.tsx
│   ├── tags/
│   │   ├── TagInput.tsx
│   │   ├── TagChip.tsx
│   │   └── TagList.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── Tooltip.tsx
│   └── layout/
│       ├── Header.tsx
│       └── ThemeToggle.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── types.ts
│   ├── openrouter/
│   │   ├── client.ts
│   │   └── models.ts
│   └── utils/
│       ├── markdown.ts
│       └── date.ts
├── hooks/
│   ├── useChat.ts
│   ├── useAuth.ts
│   └── useTags.ts
├── contexts/
│   ├── AuthContext.tsx
│   ├── ChatContext.tsx
│   └── ThemeContext.tsx
├── types/
│   └── index.ts
├── public/
│   └── icons/
├── .env.local.example
├── package.json
├── tsconfig.json
└── next.config.js
```

### 6.3 Key Technical Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Framework | Next.js 14 | Server components, API routes, excellent DX |
| Language | TypeScript | Type safety, better IDE support |
| Database | Supabase (PostgreSQL) | Easy setup, real-time capabilities, auth included |
| LLM API | OpenRouter | Single API for multiple models, cost-effective |
| Styling | CSS Modules + Variables | Scoped styles, native dark mode support |
| State Management | React Context | Sufficient for app complexity, no extra deps |
| Markdown | react-markdown | Lightweight, extensible |

---

## 7. Database Schema

### 7.1 Entity Relationship Diagram

```
┌─────────────────────┐       ┌─────────────────────┐
│       users         │       │        chats        │
├─────────────────────┤       ├─────────────────────┤
│ id (PK, uuid)       │───┐   │ id (PK, uuid)       │
│ email               │   │   │ user_id (FK)        │──┐
│ created_at          │   └──▶│ title               │  │
│ updated_at          │       │ model               │  │
│ theme_preference    │       │ created_at          │  │
└─────────────────────┘       │ updated_at          │  │
                              │ is_smart_route      │  │
                              └─────────────────────┘  │
                                        │              │
                                        │              │
                              ┌─────────▼─────────┐   │
                              │     messages      │   │
                              ├───────────────────┤   │
                              │ id (PK, uuid)     │   │
                              │ chat_id (FK)      │◀──┘
                              │ role              │
                              │ content           │
                              │ model_used        │
                              │ route_reason      │
                              │ created_at        │
                              └───────────────────┘

┌─────────────────────┐       ┌─────────────────────┐
│        tags         │       │     chat_tags       │
├─────────────────────┤       ├─────────────────────┤
│ id (PK, uuid)       │◀──────│ tag_id (FK)         │
│ user_id (FK)        │       │ chat_id (FK)        │
│ name                │       │ created_at          │
│ color               │       └─────────────────────┘
│ created_at          │
└─────────────────────┘
```

### 7.2 SQL Schema

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    theme_preference TEXT DEFAULT 'system' CHECK (theme_preference IN ('light', 'dark', 'system')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Chats table
CREATE TABLE public.chats (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL DEFAULT 'New Chat',
    model TEXT NOT NULL DEFAULT 'gpt-5.2',
    is_smart_route BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Messages table
CREATE TABLE public.messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    chat_id UUID NOT NULL REFERENCES public.chats(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
    content TEXT NOT NULL,
    model_used TEXT,
    route_reason TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tags table
CREATE TABLE public.tags (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    color TEXT NOT NULL DEFAULT '#6366f1',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, name)
);

-- Chat-Tags junction table
CREATE TABLE public.chat_tags (
    chat_id UUID NOT NULL REFERENCES public.chats(id) ON DELETE CASCADE,
    tag_id UUID NOT NULL REFERENCES public.tags(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (chat_id, tag_id)
);

-- Indexes for performance
CREATE INDEX idx_chats_user_id ON public.chats(user_id);
CREATE INDEX idx_chats_created_at ON public.chats(created_at DESC);
CREATE INDEX idx_messages_chat_id ON public.messages(chat_id);
CREATE INDEX idx_messages_created_at ON public.messages(created_at);
CREATE INDEX idx_tags_user_id ON public.tags(user_id);

-- Full-text search on messages
CREATE INDEX idx_messages_content_search ON public.messages 
    USING gin(to_tsvector('english', content));

-- Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_tags ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users
CREATE POLICY "Users can read own profile" ON public.users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for chats
CREATE POLICY "Users can read own chats" ON public.chats
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own chats" ON public.chats
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own chats" ON public.chats
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own chats" ON public.chats
    FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for messages
CREATE POLICY "Users can read own messages" ON public.messages
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.chats 
            WHERE chats.id = messages.chat_id 
            AND chats.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can create messages in own chats" ON public.messages
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.chats 
            WHERE chats.id = messages.chat_id 
            AND chats.user_id = auth.uid()
        )
    );

-- RLS Policies for tags
CREATE POLICY "Users can manage own tags" ON public.tags
    FOR ALL USING (auth.uid() = user_id);

-- RLS Policies for chat_tags
CREATE POLICY "Users can manage own chat_tags" ON public.chat_tags
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.chats 
            WHERE chats.id = chat_tags.chat_id 
            AND chats.user_id = auth.uid()
        )
    );

-- Function to auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_chats_updated_at
    BEFORE UPDATE ON public.chats
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function for full-text search
CREATE OR REPLACE FUNCTION search_messages(search_query TEXT, user_uuid UUID)
RETURNS TABLE (
    chat_id UUID,
    chat_title TEXT,
    message_content TEXT,
    created_at TIMESTAMPTZ
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        c.id AS chat_id,
        c.title AS chat_title,
        m.content AS message_content,
        m.created_at
    FROM public.messages m
    JOIN public.chats c ON m.chat_id = c.id
    WHERE c.user_id = user_uuid
    AND to_tsvector('english', m.content) @@ plainto_tsquery('english', search_query)
    ORDER BY m.created_at DESC
    LIMIT 50;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

---

## 8. API Integration

### 8.1 OpenRouter Configuration

```typescript
// lib/openrouter/client.ts

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1';

export const MODEL_MAP = {
  'gpt-5.2': 'openai/gpt-5.2',           // Placeholder - verify actual model ID
  'gemini-3-pro': 'google/gemini-3-pro',
  'gemini-3-fast': 'google/gemini-3-flash',
  'deepseek': 'deepseek/deepseek-v3',
  'grok': 'x-ai/grok-3',
  'claude-opus-4.5': 'anthropic/claude-opus-4.5',
  'claude-sonnet-4.5': 'anthropic/claude-sonnet-4.5',
  'perplexity': 'perplexity/sonar-pro',
  // Router model (cheap & fast)
  'router': 'anthropic/claude-3-haiku-20240307'
} as const;

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function sendChatCompletion(
  messages: ChatMessage[],
  model: keyof typeof MODEL_MAP,
  stream: boolean = true
) {
  const response = await fetch(`${OPENROUTER_API_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
      'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL,
      'X-Title': 'SwitchAI'
    },
    body: JSON.stringify({
      model: MODEL_MAP[model],
      messages,
      stream
    })
  });

  return response;
}
```

### 8.2 API Routes

#### Chat Completion (`/api/chat`)
```typescript
// POST /api/chat
interface ChatRequest {
  chatId: string;
  message: string;
  model: string;
}

interface ChatResponse {
  // Streamed response with SSE
}
```

#### Smart Route (`/api/smart-route`)
```typescript
// POST /api/smart-route
interface SmartRouteRequest {
  message: string;
}

interface SmartRouteResponse {
  selectedModel: string;
  reason: string;
}
```

#### Chats CRUD (`/api/chats`)
```typescript
// GET /api/chats - List all chats
// POST /api/chats - Create new chat
// GET /api/chats/[id] - Get chat details
// PATCH /api/chats/[id] - Update chat
// DELETE /api/chats/[id] - Delete chat
```

---

## 9. UI/UX Design

### 9.1 Design System

#### Color Palette

```css
:root {
  /* Primary Brand Colors */
  --primary-50: #eef2ff;
  --primary-100: #e0e7ff;
  --primary-500: #6366f1;
  --primary-600: #4f46e5;
  --primary-700: #4338ca;
  
  /* Neutral Colors */
  --gray-50: #f9fafb;
  --gray-100: #f3f4f6;
  --gray-200: #e5e7eb;
  --gray-300: #d1d5db;
  --gray-400: #9ca3af;
  --gray-500: #6b7280;
  --gray-600: #4b5563;
  --gray-700: #374151;
  --gray-800: #1f2937;
  --gray-900: #111827;
  --gray-950: #030712;
  
  /* Semantic Colors */
  --success: #10b981;
  --warning: #f59e0b;
  --error: #ef4444;
  --info: #3b82f6;
  
  /* Model Colors (for visual distinction) */
  --model-gpt: #10a37f;
  --model-gemini: #4285f4;
  --model-deepseek: #0066ff;
  --model-grok: #000000;
  --model-claude: #cc785c;
  --model-perplexity: #1fb8b8;
}

/* Dark Mode */
[data-theme="dark"] {
  --bg-primary: var(--gray-950);
  --bg-secondary: var(--gray-900);
  --bg-tertiary: var(--gray-800);
  --text-primary: var(--gray-50);
  --text-secondary: var(--gray-400);
  --border-color: var(--gray-700);
}

/* Light Mode */
[data-theme="light"] {
  --bg-primary: #ffffff;
  --bg-secondary: var(--gray-50);
  --bg-tertiary: var(--gray-100);
  --text-primary: var(--gray-900);
  --text-secondary: var(--gray-600);
  --border-color: var(--gray-200);
}
```

#### Typography

```css
:root {
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: 'Fira Code', 'JetBrains Mono', monospace;
  
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
}
```

#### Spacing & Sizing

```css
:root {
  --spacing-1: 0.25rem;
  --spacing-2: 0.5rem;
  --spacing-3: 0.75rem;
  --spacing-4: 1rem;
  --spacing-5: 1.25rem;
  --spacing-6: 1.5rem;
  --spacing-8: 2rem;
  --spacing-10: 2.5rem;
  --spacing-12: 3rem;
  
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;
  --radius-full: 9999px;
  
  --sidebar-width: 280px;
  --header-height: 56px;
}
```

### 9.2 Component Designs

#### Layout Wireframe

```
┌────────────────────────────────────────────────────────────────────┐
│ ┌─ SIDEBAR ─────────┐ ┌─ MAIN CONTENT ──────────────────────────┐ │
│ │                   │ │                                          │ │
│ │ [+ New Chat]      │ │ ┌─ MODEL TABS ─────────────────────────┐ │ │
│ │                   │ │ │ GPT-5.2 | Gemini | DeepSeek | ...    │ │ │
│ │ [🔍 Search...]    │ │ └──────────────────────────────────────┘ │ │
│ │                   │ │                                          │ │
│ │ ─── Recent ───    │ │           ┌─────────────────────┐        │ │
│ │ │ Chat Title 1 │  │ │           │                     │        │ │
│ │ │ 2 hours ago  │  │ │           │    Welcome to       │        │ │
│ │ │ [#tag1]      │  │ │           │     SwitchAI        │        │ │
│ │ └──────────────┘  │ │           │                     │        │ │
│ │                   │ │           │  Select a model or  │        │ │
│ │ │ Chat Title 2 │  │ │           │  use Smart Route    │        │ │
│ │ │ Yesterday    │  │ │           │                     │        │ │
│ │ │ [#tag2][#tag3] │ │           └─────────────────────┘        │ │
│ │ └──────────────┘  │ │                                          │ │
│ │                   │ │ ──────────────────────────────────────── │ │
│ │                   │ │                                          │ │
│ │                   │ │ ┌──────────────────────────────────────┐ │ │
│ │                   │ │ │ Type your message...           [▶]  │ │ │
│ │                   │ │ └──────────────────────────────────────┘ │ │
│ └───────────────────┘ └──────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────┘
```

#### Model Selector Tabs

```
┌────────────────────────────────────────────────────────────────────┐
│  ● GPT-5.2  │  ◐ Gemini Pro  │  ◐ Gemini Fast  │  ◐ DeepSeek    │
│  ◐ Grok    │  ◐ Opus 4.5   │  ◐ Sonnet 4.5  │  ◐ Perplexity   │
│                                                    │  ⚡ Smart Route │
└────────────────────────────────────────────────────────────────────┘
```

#### Chat Message Bubbles

```
┌─────────────────────────────────────────────────────────────────┐
│                                              ┌──────────────────┐│
│                                              │ How do I create  ││
│                                              │ a React hook?    ││
│                                              └──────────────────┘│
│                                                           ▲ You  │
│ ───────────────────────────────────────────────────────────────  │
│                                                                   │
│ ┌──────────────────────────────────────────────────────────────┐ │
│ │ 🤖 GPT-5.2                                              📋   │ │
│ │                                                              │ │
│ │ Here's how to create a custom React hook:                    │ │
│ │                                                              │ │
│ │ ```javascript                                                │ │
│ │ import { useState, useEffect } from 'react';                 │ │
│ │                                                              │ │
│ │ function useCustomHook(initialValue) {                       │ │
│ │   const [value, setValue] = useState(initialValue);          │ │
│ │   ...                                                        │ │
│ │ }                                                            │ │
│ │ ```                                                          │ │
│ └──────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

#### Smart Route Indicator

```
┌─────────────────────────────────────────────────────────────────┐
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ ⚡ Smart Route selected: Claude Sonnet 4.5                  │ │
│ │ 💡 Reason: Your question involves coding with explanation,  │ │
│ │    which Sonnet handles well with balanced depth & speed.   │ │
│ └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

### 9.3 Responsive Breakpoints

| Breakpoint | Width | Behavior |
|------------|-------|----------|
| Mobile | < 640px | Sidebar hidden by default, full-width chat |
| Tablet | 640px - 1024px | Collapsible sidebar, responsive model tabs |
| Desktop | > 1024px | Full layout with persistent sidebar |

---

## 10. Development Plan

### Phase 1: Foundation (Days 1-3)
- [ ] Project setup with Next.js 14
- [ ] Supabase project creation and configuration
- [ ] Database schema implementation
- [ ] Basic authentication flow
- [ ] Environment variables setup
- [ ] Base styling and design system

### Phase 2: Core Chat (Days 4-7)
- [ ] Chat UI components (input, messages, bubbles)
- [ ] OpenRouter integration
- [ ] Model selector tabs
- [ ] Streaming response handling
- [ ] Markdown rendering with syntax highlighting
- [ ] Basic chat CRUD operations

### Phase 3: Smart Route (Days 8-9)
- [ ] Router prompt engineering
- [ ] Smart Route API endpoint
- [ ] Model selection display
- [ ] Route reason component
- [ ] Testing with various query types

### Phase 4: Sidebar & History (Days 10-12)
- [ ] Sidebar layout and styling
- [ ] Chat list component
- [ ] Chat creation and selection
- [ ] Chat renaming and deletion
- [ ] Timestamp formatting
- [ ] Auto-generated titles

### Phase 5: Tags & Search (Days 13-15)
- [ ] Tag data model and API
- [ ] Tag input with autocomplete
- [ ] Tag chips and colors
- [ ] Search functionality
- [ ] Filter by tags and model
- [ ] Real-time search results

### Phase 6: Polish & Launch (Days 16-18)
- [ ] Dark mode implementation
- [ ] Responsive design optimization
- [ ] Error handling and loading states
- [ ] Performance optimization
- [ ] Testing and bug fixes
- [ ] Documentation

### Development Timeline (Gantt-style)

```
Week 1      Week 2      Week 3
|-----------|-----------|-----------|
Foundation  ████
Core Chat       ████████
Smart Route            ████
Sidebar/History            ████████
Tags & Search                  ████████
Polish & Launch                    ████████
```

---

## 11. Security Considerations

### Authentication
- Supabase Auth for secure user authentication
- JWT tokens with proper expiration
- Password requirements enforcement
- Email verification

### Data Protection
- Row Level Security (RLS) on all tables
- User data isolation
- Encrypted connections (HTTPS)
- API key security (server-side only)

### API Security
- Rate limiting on API routes
- Input validation and sanitization
- CORS configuration
- Content Security Policy headers

### Privacy
- No logging of chat contents in server logs
- User data deletion capability
- Clear data retention policies

---

## 12. Success Metrics

### Key Performance Indicators (KPIs)

| Metric | Target | Measurement |
|--------|--------|-------------|
| Response Latency | < 200ms TTFB | Server monitoring |
| Smart Route Accuracy | > 80% user satisfaction | User feedback |
| Chat Load Time | < 500ms | Performance monitoring |
| Search Speed | < 100ms | Query timing |
| User Retention | > 40% week 2 | Analytics |
| Daily Active Users | Growing 10% WoW | Analytics |

### Quality Metrics

- Zero critical bugs in production
- 98%+ uptime
- Lighthouse score > 90 for all pages
- Mobile usability score > 95

---

## 13. Environment Variables

```bash
# .env.local.example

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# OpenRouter
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxx

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=SwitchAI
```

---

## 14. Pre-Development Checklist

Before starting development, ensure:

- [ ] Supabase project created
- [ ] OpenRouter account with API key
- [ ] Model availability verified on OpenRouter
- [ ] Design mockups approved (if applicable)
- [ ] PRD reviewed and approved by stakeholder

---

## 15. Dependencies

### Production Dependencies

```json
{
  "dependencies": {
    "next": "^14.1.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@supabase/supabase-js": "^2.39.0",
    "@supabase/ssr": "^0.1.0",
    "react-markdown": "^9.0.0",
    "rehype-highlight": "^7.0.0",
    "remark-gfm": "^4.0.0"
  }
}
```

### Development Dependencies

```json
{
  "devDependencies": {
    "typescript": "^5.3.0",
    "@types/react": "^18.2.0",
    "@types/node": "^20.10.0",
    "eslint": "^8.55.0",
    "eslint-config-next": "^14.1.0"
  }
}
```

---

## Appendix A: Model Strength Matrix

| Model | Reasoning | Speed | Coding | Creative | Research | Multimodal |
|-------|-----------|-------|--------|----------|----------|------------|
| GPT-5.2 | ★★★★★ | ★★★☆☆ | ★★★★☆ | ★★★★☆ | ★★★★☆ | ★★★★☆ |
| Gemini 3 Pro | ★★★★☆ | ★★★☆☆ | ★★★★☆ | ★★★★☆ | ★★★★★ | ★★★★★ |
| Gemini 3 Fast | ★★★☆☆ | ★★★★★ | ★★★☆☆ | ★★★☆☆ | ★★★☆☆ | ★★★★☆ |
| DeepSeek | ★★★★☆ | ★★★★☆ | ★★★★★ | ★★☆☆☆ | ★★★☆☆ | ★★☆☆☆ |
| Grok | ★★★☆☆ | ★★★★☆ | ★★★☆☆ | ★★★★☆ | ★★★★★ | ★★☆☆☆ |
| Claude Opus | ★★★★★ | ★★☆☆☆ | ★★★★★ | ★★★★★ | ★★★★☆ | ★★★☆☆ |
| Claude Sonnet | ★★★★☆ | ★★★★☆ | ★★★★★ | ★★★★☆ | ★★★★☆ | ★★★☆☆ |
| Perplexity | ★★★☆☆ | ★★★★☆ | ★★☆☆☆ | ★★☆☆☆ | ★★★★★ | ★★☆☆☆ |

---

## Approval

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Product Owner | | | |
| Tech Lead | | | |
| Designer | | | |
| Developer | | | |

---

**Document Status:** Ready for Review  
**Next Step:** Stakeholder approval before development begins
