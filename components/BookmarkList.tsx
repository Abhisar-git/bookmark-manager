'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase.client'
import { Trash2, ExternalLink, Globe } from 'lucide-react'
import { deleteBookmark } from '@/app/actions'

type Bookmark = {
  id: string
  title: string
  url: string
}

export default function BookmarkList({ initialBookmarks }: { initialBookmarks: Bookmark[] }) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks)
  const supabase = createClient()

  // Sync state if server data changes (initial load)
  useEffect(() => {
    setBookmarks(initialBookmarks)
  }, [initialBookmarks])

  useEffect(() => {
    // Enable Realtime subscription
    const channel = supabase
      .channel('schema-db-changes')
      .on('postgres_changes', {
        event: '*', // Listen for INSERT and DELETE
        schema: 'public',
        table: 'bookmarks',
      }, (payload) => {
        if (payload.eventType === 'INSERT') {
          const newBookmark = payload.new as Bookmark
          setBookmarks((prev) => [newBookmark, ...prev])
        } else if (payload.eventType === 'DELETE') {
          setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id))
        }
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [supabase])

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {bookmarks.map((bookmark) => (
        <div key={bookmark.id} className="group relative flex flex-col justify-between rounded-xl border border-gray-800 bg-gray-900 p-5 transition-all hover:border-blue-500/50 hover:bg-gray-800/50">
          <div>
            <div className="flex items-start justify-between">
              <div className="rounded-lg bg-blue-500/10 p-2 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                <Globe className="h-5 w-5" />
              </div>
            </div>
            <h3 className="mt-4 font-bold text-lg text-white truncate" title={bookmark.title}>{bookmark.title}</h3>
            <p className="text-xs text-gray-500 mt-1 truncate">{bookmark.url}</p>
          </div>
          
          <div className="mt-6 flex items-center justify-between border-t border-gray-800 pt-4">
             <a 
               href={bookmark.url} 
               target="_blank" 
               rel="noreferrer" 
               className="flex items-center text-sm font-medium text-blue-400 hover:text-blue-300 transition"
             >
               Visit Site <ExternalLink className="ml-1 h-3.5 w-3.5" />
             </a>
             <button
                onClick={async () => await deleteBookmark(bookmark.id)}
                className="rounded-lg p-2 text-gray-500 hover:bg-red-500/10 hover:text-red-500 transition-colors"
             >
                <Trash2 className="h-4.5 w-4.5" />
             </button>
          </div>
        </div>
      ))}
      
      {bookmarks.length === 0 && (
        <div className="col-span-full py-20 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gray-900 border border-gray-800 mb-4 text-gray-600">
            <Globe className="h-8 w-8" />
          </div>
          <p className="text-gray-400 font-medium">No bookmarks found</p>
          <p className="text-sm text-gray-600 mt-1">Start by adding your first link above.</p>
        </div>
      )}
    </div>
  )
}