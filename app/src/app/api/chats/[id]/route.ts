import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// GET - Get a specific chat with messages
export async function GET(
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

        const { id } = await params;

        const { data: chat, error } = await supabase
            .from('chats')
            .select(`
        *,
        messages (
          id,
          content,
          role,
          model_used,
          route_reason,
          created_at
        ),
        chat_tags (
          tag_id,
          tags (
            id,
            name,
            color
          )
        )
      `)
            .eq('id', id)
            .eq('user_id', currentUser.id)
            .single();

        if (error) {
            console.error('Error fetching chat:', error);
            return NextResponse.json({ error: 'Chat not found' }, { status: 404 });
        }

        // Transform to flatten tags and sort messages
        const transformedChat = {
            ...chat,
            messages: chat.messages?.sort((a: any, b: any) =>
                new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
            ) || [],
            tags: chat.chat_tags?.map((ct: any) => ct.tags).filter(Boolean) || [],
            chat_tags: undefined
        };

        return NextResponse.json(transformedChat);
    } catch (error) {
        console.error('Chat API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// PATCH - Update a chat (title, model, etc.)
export async function PATCH(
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

        const { id } = await params;
        const updates = await request.json();

        // Only allow updating certain fields
        const allowedUpdates: Record<string, any> = {};
        if (updates.title) allowedUpdates.title = updates.title;
        if (updates.model) allowedUpdates.model = updates.model;
        if (typeof updates.is_smart_route === 'boolean') {
            allowedUpdates.is_smart_route = updates.is_smart_route;
        }

        const { data: chat, error } = await supabase
            .from('chats')
            .update(allowedUpdates)
            .eq('id', id)
            .eq('user_id', currentUser.id)
            .select()
            .single();

        if (error) {
            console.error('Error updating chat:', error);
            return NextResponse.json({ error: 'Failed to update chat' }, { status: 500 });
        }

        return NextResponse.json(chat);
    } catch (error) {
        console.error('Chat API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// DELETE - Delete a chat
export async function DELETE(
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

        const { id } = await params;

        const { error } = await supabase
            .from('chats')
            .delete()
            .eq('id', id)
            .eq('user_id', currentUser.id);

        if (error) {
            console.error('Error deleting chat:', error);
            return NextResponse.json({ error: 'Failed to delete chat' }, { status: 500 });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Chat API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
