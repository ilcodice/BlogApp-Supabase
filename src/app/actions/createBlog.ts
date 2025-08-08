'use server'

import { supabase } from '@/app/lib/supabase'
import { redirect } from 'next/navigation'

export async function createBlog(formData: FormData) {
  const title = formData.get('title')?.toString() || ''
  const body = formData.get('body')?.toString() || ''
  const author = formData.get('author')?.toString() || ''
  const cover = formData.get('cover') as File | null

  if (!cover) {
    throw new Error('Cover image is required')
  }

  const fileExt = cover.name.split('.').pop()
  const fileName = `${Date.now()}.${fileExt}`

  const { error: uploadError } = await supabase.storage
    .from('blogcovers')
    .upload(`public/${fileName}`, cover)

  if (uploadError) {
    throw new Error('Upload error: ' + uploadError.message)
  }

  const { data: urlData } = supabase.storage
    .from('blogcovers')
    .getPublicUrl(`public/${fileName}`)

  const cover_url = urlData?.publicUrl || ''

  const { error: insertError } = await supabase
    .from('blogs')
    .insert([{ title, body, author, cover_url }])

  if (insertError) {
    throw new Error('Insert error: ' + insertError.message)
  }

  redirect('/')
}
