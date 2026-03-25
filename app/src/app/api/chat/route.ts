import { NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { MODEL_CONFIG, ROUTER_MODEL, ROUTER_SYSTEM_PROMPT, type ModelKey } from '@/lib/openrouter/models';

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();
        let { data: { user } } = await supabase.auth.getUser();

        // Fallback for "no-login" mode
        if (!user) {
            user = { id: '2d9228b2-234c-471d-bd66-7250cd737991', email: 'hemanthmuchu@gmail.com' } as any;
        }

        const { messages, model, chatId, isSmartRoute } = await request.json();

        if (!messages || !Array.isArray(messages)) {
            return new Response(JSON.stringify({ error: 'Invalid messages' }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        let selectedModel = model as ModelKey;
        let routeReason: string | null = null;

        // Smart routing logic
        if (isSmartRoute) {
            const lastUserMessage = messages.filter((m: any) => m.role === 'user').pop();

            if (lastUserMessage) {
                const routerResponse = await fetch(OPENROUTER_API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
                        'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
                        'X-Title': 'SwitchAI'
                    },
                    body: JSON.stringify({
                        model: ROUTER_MODEL,
                        messages: [
                            { role: 'system', content: ROUTER_SYSTEM_PROMPT },
                            { role: 'user', content: lastUserMessage.content }
                        ],
                        temperature: 0.3,
                        max_tokens: 150
                    })
                });

                if (routerResponse.ok) {
                    const routerData = await routerResponse.json();
                    const routerContent = routerData.choices?.[0]?.message?.content || '';

                    try {
                        const parsed = JSON.parse(routerContent);
                        if (parsed.model && MODEL_CONFIG[parsed.model as ModelKey]) {
                            selectedModel = parsed.model as ModelKey;
                            routeReason = parsed.reason || 'Model selected by Smart Route';
                        }
                    } catch {
                        // Default to gemini-flash if parsing fails
                        selectedModel = 'gemini-flash';
                        routeReason = 'Default selection due to routing analysis';
                    }
                }
            }
        }

        const modelConfig = MODEL_CONFIG[selectedModel] || MODEL_CONFIG['gemini-flash'];

        // Create the chat completion with streaming
        const response = await fetch(OPENROUTER_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
                'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
                'X-Title': 'SwitchAI'
            },
            body: JSON.stringify({
                model: modelConfig.id,
                messages: messages.map((m: any) => ({
                    role: m.role,
                    content: m.content
                })),
                stream: true
            })
        });

        if (!response.ok) {
            const error = await response.text();
            console.error('OpenRouter error:', response.status, error);
            console.error('Model used:', modelConfig.id);
            return new Response(JSON.stringify({ error: `Failed to get AI response (${response.status}): ${error.substring(0, 200)}` }), {
                status: 500,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // Create a TransformStream to process the SSE response
        const encoder = new TextEncoder();
        const decoder = new TextDecoder();

        // Send model info first if smart route was used
        let modelInfoSent = false;

        const stream = new ReadableStream({
            async start(controller) {
                // Send route info first
                if (isSmartRoute && routeReason) {
                    const routeInfo = JSON.stringify({
                        type: 'route_info',
                        model: selectedModel,
                        modelName: modelConfig.name,
                        reason: routeReason
                    });
                    controller.enqueue(encoder.encode(`data: ${routeInfo}\n\n`));
                }

                const reader = response.body?.getReader();
                if (!reader) {
                    controller.close();
                    return;
                }

                let buffer = '';

                try {
                    while (true) {
                        const { done, value } = await reader.read();
                        if (done) break;

                        buffer += decoder.decode(value, { stream: true });
                        const lines = buffer.split('\n');
                        buffer = lines.pop() || '';

                        for (const line of lines) {
                            if (line.startsWith('data: ')) {
                                const data = line.slice(6);
                                if (data === '[DONE]') {
                                    controller.enqueue(encoder.encode('data: [DONE]\n\n'));
                                    continue;
                                }

                                try {
                                    const parsed = JSON.parse(data);
                                    const content = parsed.choices?.[0]?.delta?.content;
                                    if (content) {
                                        const chunk = JSON.stringify({ type: 'content', content });
                                        controller.enqueue(encoder.encode(`data: ${chunk}\n\n`));
                                    }
                                } catch {
                                    // Skip malformed JSON
                                }
                            }
                        }
                    }
                } finally {
                    reader.releaseLock();
                    controller.close();
                }
            }
        });

        return new Response(stream, {
            headers: {
                'Content-Type': 'text/event-stream',
                'Cache-Control': 'no-cache',
                'Connection': 'keep-alive',
                'X-Model-Used': selectedModel,
                'X-Route-Reason': routeReason || ''
            }
        });
    } catch (error) {
        console.error('Chat API error:', error);
        return new Response(JSON.stringify({ error: 'Internal server error' }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
