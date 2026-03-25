export interface Message {
    id: string;
    chat_id: string;
    role: 'user' | 'assistant' | 'system';
    content: string;
    model_used?: string;
    route_reason?: string;
    created_at: string;
}

export interface Chat {
    id: string;
    user_id: string;
    title: string;
    model: string;
    is_smart_route: boolean;
    created_at: string;
    updated_at: string;
    messages?: Message[];
    tags?: Tag[];
}

export interface Tag {
    id: string;
    user_id: string;
    name: string;
    color: string;
    created_at: string;
}

export interface ChatTag {
    chat_id: string;
    tag_id: string;
    created_at: string;
}

export interface User {
    id: string;
    email: string;
    theme_preference: 'light' | 'dark' | 'system';
    created_at: string;
    updated_at: string;
}

export interface SmartRouteResult {
    model: string;
    reason: string;
}

export interface ChatCompletionMessage {
    role: 'user' | 'assistant' | 'system';
    content: string;
}
