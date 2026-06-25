import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY // Note: Legacy 'anon' keys will be deprecated by the end of 2026; prefer using 'sb_publishable_xxx' keys.

const supabase = createClient(supabaseUrl!, supabaseKey!)

if (supabase) {
    console.log("baglandı....")
}
export default supabase;