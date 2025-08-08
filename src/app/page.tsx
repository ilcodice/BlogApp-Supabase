'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/app/lib/supabase'

export default function BlogList() {
  const [blogs, setBlogs] = useState<any[]>([])
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchBlogs() {
      const { data, error } = await supabase
        .from('blogs')
        .select('id, title, body, author, cover_url, inserted_at')
        .order('inserted_at', { ascending: false })

      if (error) {
        setError(error.message)
      } else {
        setBlogs(data)
      }
    }

    fetchBlogs()
  }, [])

  if (error)
    return (
      <p className="max-w-lg mx-auto mt-8 text-center text-red-600">
        error by loading blogs: {error}
      </p>
    )

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-10 bg-gray-100 text-black min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">Alle Blogs</h1>

      {blogs.length === 0 && (
        <p className="text-center text-gray-700">No blogs found.</p>
      )}

      {blogs.map((blog) => (
        <article
          key={blog.id}
          className="bg-white rounded-lg shadow-2xl p-6 space-y-4"
        >
          
          {blog.cover_url && (
            <img
              src={blog.cover_url}
              alt={`Cover image for ${blog.title}`}
              className="w-full h-auto rounded-md object-contain"
              style={{ maxHeight: '300px' }}
            />
          )}
          <h2 className="text-2xl font-semibold">Title: {blog.title}</h2>
          <p className="whitespace-pre-line">Blog: {blog.body}</p>
          <div className="flex justify-between items-center text-sm text-gray-600">
            <span>Autor: {blog.author}</span>
            <time dateTime={blog.inserted_at}>
              Published: {new Date(blog.inserted_at).toLocaleDateString()}
            </time>
          </div>
        </article>
      ))}
    </div>
  )
}
