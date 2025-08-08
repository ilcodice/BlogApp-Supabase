'use client'

import { useState, useRef } from 'react'
import { createBlog } from '@/app/actions/createBlog'

export default function CreateBlog() {
  const [fileName, setFileName] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const openFileDialog = () => fileInputRef.current?.click()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setFileName(file?.name || null)
  }

  return (
    <form
      action={createBlog}
      className="max-w-md mx-auto p-8 bg-white rounded-xl shadow-lg space-y-6"
    >
      <input
        name="title"
        type="text"
        placeholder="Title"
        required
        className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-indigo-300 text-gray-900 placeholder-gray-400 transition"
      />
      <textarea
        name="body"
        placeholder="Blog content"
        required
        className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-indigo-300 text-gray-900 placeholder-gray-400 min-h-[150px] resize-none transition"
      />
      <input
        name="author"
        type="text"
        placeholder="Author"
        required
        className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-indigo-300 text-gray-900 placeholder-gray-400 transition"
      />

      <input
        name="cover"
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        required
      />

      <button
        type="button"
        onClick={openFileDialog}
        className="w-full py-3 rounded-lg bg-gray-100 text-black font-medium hover:bg-gray-300 transition-colors shadow-md"
      >
        {fileName ?? 'Select cover image'}
      </button>

      <button
        type="submit"
        className="w-full py-3 rounded-lg bg-gray-100 text-black font-medium hover:bg-gray-300 transition-colors shadow-md"
      >
        Create Blog
      </button>
    </form>
  )
}
