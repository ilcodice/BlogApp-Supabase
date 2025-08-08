import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function getBlogs() {
  const cookieStore = cookies() as any

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: () => {}, // ignore for now
      },
    }
  )

  const { data, error } = await supabase
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false })

  return data || []
}
