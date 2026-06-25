import { NextResponse } from 'next/server'
import supabase from '@/lib/supabase'



// POST: Yeni kullanıcı oluştur
export async function POST(request: Request) {
    try {

        const body = await request.json()

        const { data, error } = await supabase
            .from('kullanicilar')
            .insert([{
                user_id: body.user_id,
                display_name: body.display_name,
                image: body.image,
                bio: body.bio,
                interests: body.interests || [],
                blocked: body.blocked || [],
                matches: body.matches || []
            }])
            .select()
            .single()

        if (error) throw error
        return NextResponse.json(data, { status: 201 })
    } catch (error) {
        console.error('Users POST error:', error)
        return NextResponse.json(
            { error: 'Kullanıcı oluşturulamadı' },
            { status: 500 }
        )
    }
}

