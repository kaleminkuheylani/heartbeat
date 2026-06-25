import { NextResponse } from 'next/server'
import supabase from '@/lib/supabase'

// GET: Mesajları getir
export async function GET(request: Request) {
    try {

        const { searchParams } = new URL(request.url)
        const conversationId = searchParams.get('conversation_id')
        const senderId = searchParams.get('sender_id')
        const receiverId = searchParams.get('receiver_id')

        let query = supabase.from('messages').select('*')

        if (conversationId) {
            query = query.eq('conversation_id', conversationId)
        } else if (senderId && receiverId) {
            query = query.or(`sender_id.eq.${senderId},receiver_id.eq.${senderId}`)
                .or(`sender_id.eq.${receiverId},receiver_id.eq.${receiverId}`)
        }

        const { data, error } = await query.order('created_at', { ascending: true })

        if (error) throw error
        return NextResponse.json(data)
    } catch (error) {
        console.error('Messages GET error:', error)
        return NextResponse.json(
            { error: 'Mesajlar getirilemedi' },
            { status: 500 }
        )
    }
}

// POST: Yeni mesaj gönder
export async function POST(request: Request) {
    try {

        const body = await request.json()

        const { data, error } = await supabase
            .from('messages')
            .insert([{
                message_id: body.message_id,
                sender_id: body.sender_id,
                receiver_id: body.receiver_id,
                content: body.content,
                conversation_id: body.conversation_id
            }])
            .select()
            .single()

        if (error) throw error
        return NextResponse.json(data, { status: 201 })
    } catch (error) {
        console.error('Messages POST error:', error)
        return NextResponse.json(
            { error: 'Mesaj gönderilemedi' },
            { status: 500 }
        )
    }
}

