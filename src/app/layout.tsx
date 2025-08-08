import './globals.css'

export const metadata = {
  title: 'Blog App',
  description: 'Simple blog with Supabase and Next.js',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-800 font-sans">
        <main className="max-w-3xl mx-auto px-4 py-8">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-black ">My Blog</h1>
            <nav className="mt-4 space-x-4">
              <a href="/" className="text-black hover:bg-gray-200">All Blogs</a>
              <a href="/create" className="text-black hover:bg-gray-200">Create New Blog</a>
            </nav>
          </header>
          {children}
        </main>
      </body>
    </html>
  )
}
