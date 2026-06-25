import { NextResponse } from 'next/server'
import supabase from '@/lib/supabase'

// GET: Konuşmaları getir
export async function GET(request: Request) {
    try {

        const { searchParams } = new URL(request.url)
        const conversationId = searchParams.get('conversation_id')

        if (conversationId) {
            const { data, error } = await supabase
                .from('conversations')
                .select('*')
                .eq('conversation_id', conversationId)
                .single()

            if (error) throw error
            return NextResponse.json(data)
        }

        const { data, error } = await supabase
            .from('conversations')
            .select('*')

        if (error) throw error
        return NextResponse.json(data)
    } catch (error) {
        console.error('Conversations GET error:', error)
        return NextResponse.json(
            { error: 'Konuşmalar getirilemedi' },
            { status: 500 }
        )
    }
}