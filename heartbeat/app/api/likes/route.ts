import { NextResponse } from 'next/server'
import supabase from '@/lib/supabase'


// POST: Yeni beğeni oluştur
export async function POST(request: Request) {
    try {

        const body = await request.json()

        const { data, error } = await supabase
            .from('likes')
            .insert([{
                liker_id: body.liker_id,
                liked_id: body.liked_id
            }])
            .select()
            .single()

        if (error) throw error
        return NextResponse.json(data, { status: 201 })
    } catch (error) {
        console.error('Likes POST error:', error)
        return NextResponse.json(
            { error: 'Beğeni oluşturulamadı' },
            { status: 500 }
        )
    }
}

