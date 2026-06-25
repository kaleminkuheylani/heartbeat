import { NextResponse } from 'next/server'
import supabase from '@/lib/supabase'

// GET: Eşleşmeleri getir
export async function GET(request: Request) {
    try {

        const { searchParams } = new URL(request.url)
        const userId = searchParams.get('user_id')

        let query = supabase
            .from('match_participants')
            .select('match_id, user_id')

        if (userId) {
            query = query.eq('user_id', userId)
        }

        const { data, error } = await query

        if (error) throw error
        return NextResponse.json(data)
    } catch (error) {
        console.error('Matches GET error:', error)
        return NextResponse.json(
            { error: 'Eşleşmeler getirilemedi' },
            { status: 500 }
        )
    }
}

// POST: Yeni eşleşme oluştur
export async function POST(request: Request) {
    try {
        const body = await request.json()

        // Match oluştur
        const { data: matchData, error: matchError } = await supabase
            .from('match_participants')
            .insert([
                { match_id: body.match_id, user_id: body.user_id_1 },
                { match_id: body.match_id, user_id: body.user_id_2 }
            ])

        if (matchError) throw matchError

        return NextResponse.json(matchData, { status: 201 })
    } catch (error) {
        console.error('Matches POST error:', error)
        return NextResponse.json(
            { error: 'Eşleşme oluşturulamadı' },
            { status: 500 }
        )
    }
}

// DELETE: Eşleşme sil
export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url)
        const matchId = searchParams.get('match_id')

        const { error } = await supabase
            .from('match_participants')
            .delete()
            .eq('match_id', matchId)

        if (error) throw error
        return NextResponse.json({ message: 'Eşleşme silindi' })
    } catch (error) {
        console.error('Matches DELETE error:', error)
        return NextResponse.json(
            { error: 'Eşleşme silinemedi' },
            { status: 500 }
        )
    }
}