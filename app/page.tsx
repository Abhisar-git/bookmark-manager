import { createClient } from '@/utils/supabase.server'
import { redirect } from 'next/navigation'
import BookmarkList from '@/components/BookmarkList'
import AddBookmark from '@/components/AddBookmark'

export default async function Home() {
  const supabase = await createClient()

  // 1. Check if user is authenticated
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    redirect('/login')
  }

  // 2. Initial server-side fetch
  const { data: bookmarks } = await supabase
    .from('bookmarks')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <main className="min-h-screen bg-black p-6 sm:p-12 text-gray-100">
      <div className="mx-auto max-w-5xl">
        <header className="mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight">Vault</h1>
            <p className="text-gray-500 text-sm font-medium">Your personal web archive</p>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-xs font-mono text-gray-600 hidden md:block uppercase tracking-widest">{user.email}</span>
            <form action="/auth/signout" method="post">
              <button className="rounded-lg border border-gray-800 bg-gray-900 px-5 py-2 text-xs font-bold uppercase tracking-wider text-gray-400 hover:border-white hover:text-white transition-all">
                Sign Out
              </button>
            </form>
          </div>
        </header>

        <AddBookmark />
        <BookmarkList initialBookmarks={bookmarks || []} />
      </div>
    </main>
  )
}