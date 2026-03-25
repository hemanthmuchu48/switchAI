import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// GET - List all chats for the user
export async function GET(request: NextRequest) {
    try {
        const supabase = await createClient();
        let { data: { user } } = await supabase.auth.getUser();

        // Fallback for "no-login" mode
        if (!user) {
            user = { id: '2d9228b2-234c-471d-bd66-7250cd737991', email: 'hemanthmuchu@gmail.com' } as any;
        }
        const currentUser = user!;

        const searchParams = request.nextUrl.searchParams;
        const search = searchParams.get('search');
        const tag = searchParams.get('tag');
        const model = searchParams.get('model');

        let query = supabase
            .from('chats')
            .select(`
        *,
        messages (
          id,
          content,
          role,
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
            .order('updated_at', { ascending: false });

        if (model) {
            query = query.eq('model', model);
        }

        const { data: chats, error } = await query;

        if (error) {
            console.error('Error fetching chats:', error);
            return NextResponse.json({ error: 'Failed to fetch chats' }, { status: 500 });
        }

        // Transform the data to flatten tags
        let transformedChats = chats?.map(chat => ({
            ...chat,
            tags: chat.chat_tags?.map((ct: any) => ct.tags).filter(Boolean) || [],
            chat_tags: undefined
        })) || [];

        // Filter by tag if specified
        if (tag) {
            transformedChats = transformedChats.filter(chat =>
                chat.tags.some((t: any) => t.name.toLowerCase() === tag.toLowerCase())
            );
        }

        // Filter by search term (search in messages)
        if (search) {
            const searchLower = search.toLowerCase();
            transformedChats = transformedChats.filter(chat =>
                chat.title.toLowerCase().includes(searchLower) ||
                chat.messages?.some((m: any) => m.content.toLowerCase().includes(searchLower))
            );
        }

        return NextResponse.json(transformedChats);
    } catch (error) {
        console.error('Chats API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// POST - Create a new chat
export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();
        let { data: { user } } = await supabase.auth.getUser();

        // Fallback for "no-login" mode
        if (!user) {
            user = { id: '2d9228b2-234c-471d-bd66-7250cd737991', email: 'hemanthmuchu@gmail.com' } as any;
        }
        const currentUser = user!;

        const { title, model, isSmartRoute } = await request.json();

        const { data: chat, error } = await supabase
            .from('chats')
            .insert({
                user_id: currentUser.id,
                title: title || 'New Chat',
                model: model || 'smart-route',
                is_smart_route: isSmartRoute || false
            })
            .select()
            .single();

        if (error) {
            console.error('Error creating chat:', error);
            return NextResponse.json({ error: 'Failed to create chat' }, { status: 500 });
        }

        return NextResponse.json(chat);
    } catch (error) {
        console.error('Chats API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
