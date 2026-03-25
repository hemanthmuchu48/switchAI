import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// POST - Add tag to chat
export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();
        let { data: { user } } = await supabase.auth.getUser();

        // Fallback for "no-login" mode
        if (!user) {
            user = { id: '2d9228b2-234c-471d-bd66-7250cd737991', email: 'hemanthmuchu@gmail.com' } as any;
        }
        const currentUser = user!;

        const { chatId, tagId } = await request.json();

        if (!chatId || !tagId) {
            return NextResponse.json({ error: 'Chat ID and Tag ID are required' }, { status: 400 });
        }

        // Verify ownership
        const { data: chat } = await supabase
            .from('chats')
            .select('id')
            .eq('id', chatId)
            .eq('user_id', currentUser.id)
            .single();

        if (!chat) {
            return NextResponse.json({ error: 'Chat not found' }, { status: 404 });
        }

        const { error } = await supabase
            .from('chat_tags')
            .insert({ chat_id: chatId, tag_id: tagId });

        if (error) {
            if (error.code === '23505') { // Already exists
                return NextResponse.json({ message: 'Tag already added' });
            }
            console.error('Error adding tag:', error);
            return NextResponse.json({ error: 'Failed to add tag' }, { status: 500 });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Chat tags API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// DELETE - Remove tag from chat
export async function DELETE(request: NextRequest) {
    try {
        const supabase = await createClient();
        let { data: { user } } = await supabase.auth.getUser();

        // Fallback for "no-login" mode
        if (!user) {
            user = { id: '2d9228b2-234c-471d-bd66-7250cd737991', email: 'hemanthmuchu@gmail.com' } as any;
        }
        const currentUser = user!;

        const { chatId, tagId } = await request.json();

        if (!chatId || !tagId) {
            return NextResponse.json({ error: 'Chat ID and Tag ID are required' }, { status: 400 });
        }

        const { error } = await supabase
            .from('chat_tags')
            .delete()
            .eq('chat_id', chatId)
            .eq('tag_id', tagId);

        if (error) {
            console.error('Error removing tag:', error);
            return NextResponse.json({ error: 'Failed to remove tag' }, { status: 500 });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Chat tags API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
