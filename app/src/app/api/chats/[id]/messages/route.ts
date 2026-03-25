import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// POST - Add a message to a chat
export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const supabase = await createClient();
        let { data: { user } } = await supabase.auth.getUser();

        // Fallback for "no-login" mode
        if (!user) {
            user = { id: '2d9228b2-234c-471d-bd66-7250cd737991', email: 'hemanthmuchu@gmail.com' } as any;
        }
        const currentUser = user!;

        const { id: chatId } = await params;
        const { role, content, model_used, route_reason } = await request.json();

        // Verify the chat belongs to the user
        const { data: chat, error: chatError } = await supabase
            .from('chats')
            .select('id, title')
            .eq('id', chatId)
            .eq('user_id', currentUser.id)
            .single();

        if (chatError || !chat) {
            return NextResponse.json({ error: 'Chat not found' }, { status: 404 });
        }

        // Insert the message
        const { data: message, error } = await supabase
            .from('messages')
            .insert({
                chat_id: chatId,
                role,
                content,
                model_used: model_used || null,
                route_reason: route_reason || null
            })
            .select()
            .single();

        if (error) {
            console.error('Error creating message:', error);
            return NextResponse.json({ error: 'Failed to create message' }, { status: 500 });
        }

        // Update chat title if this is the first user message and title is "New Chat"
        if (role === 'user' && chat.title === 'New Chat') {
            const title = content.slice(0, 50) + (content.length > 50 ? '...' : '');
            await supabase
                .from('chats')
                .update({ title })
                .eq('id', chatId);
        }

        // Update chat's updated_at timestamp
        await supabase
            .from('chats')
            .update({ updated_at: new Date().toISOString() })
            .eq('id', chatId);

        return NextResponse.json(message);
    } catch (error) {
        console.error('Messages API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
