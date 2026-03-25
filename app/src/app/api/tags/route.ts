import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// GET - List all tags for user
export async function GET(request: NextRequest) {
    try {
        const supabase = await createClient();
        let { data: { user } } = await supabase.auth.getUser();

        // Fallback for "no-login" mode
        if (!user) {
            user = { id: '2d9228b2-234c-471d-bd66-7250cd737991', email: 'hemanthmuchu@gmail.com' } as any;
        }
        const currentUser = user!;

        const { data: tags, error } = await supabase
            .from('tags')
            .select('*')
            .eq('user_id', currentUser.id)
            .order('name');

        if (error) {
            console.error('Error fetching tags:', error);
            return NextResponse.json({ error: 'Failed to fetch tags' }, { status: 500 });
        }

        return NextResponse.json(tags);
    } catch (error) {
        console.error('Tags API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// POST - Create a new tag
export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();
        let { data: { user } } = await supabase.auth.getUser();

        // Fallback for "no-login" mode
        if (!user) {
            user = { id: '2d9228b2-234c-471d-bd66-7250cd737991', email: 'hemanthmuchu@gmail.com' } as any;
        }
        const currentUser = user!;

        const { name, color } = await request.json();

        if (!name) {
            return NextResponse.json({ error: 'Tag name is required' }, { status: 400 });
        }

        const { data: tag, error } = await supabase
            .from('tags')
            .insert({
                user_id: currentUser.id,
                name: name.trim(),
                color: color || '#6366f1'
            })
            .select()
            .single();

        if (error) {
            if (error.code === '23505') { // Unique constraint violation
                return NextResponse.json({ error: 'Tag already exists' }, { status: 409 });
            }
            console.error('Error creating tag:', error);
            return NextResponse.json({ error: 'Failed to create tag' }, { status: 500 });
        }

        return NextResponse.json(tag);
    } catch (error) {
        console.error('Tags API error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
