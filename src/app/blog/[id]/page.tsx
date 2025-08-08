import { supabase } from '@/app/lib/supabase'

type Blog = {
  id: string
  title: string
  body: string
  author: string
  cover_url: string
}

interface Props {
  params: {
    id: string
  }
}

export default async function BlogDetail({ params }: Props) {
  const { data: blog, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('id', params.id)
    .single()

  if (error || !blog) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-10 text-center text-red-500">
        Blog not found.
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 bg-white rounded-xl shadow">
      <img
        src={blog.cover_url}
        alt={`Cover von ${blog.title}`}
        className="w-full h-64 object-cover rounded-md mb-6"
        loading="lazy"
      />
      <h1 className="text-3xl font-bold mb-2">{blog.title}</h1>
      <p className="text-gray-500 text-sm mb-4">von {blog.author}</p>
      <p className="text-gray-800 whitespace-pre-line leading-relaxed">{blog.body}</p>
    </div>
  )
}
