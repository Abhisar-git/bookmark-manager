'use server'

import { createClient } from '@/utils/supabase.server'
import { revalidatePath } from 'next/cache'

export async function addBookmark(formData: FormData) {
  const supabase = await createClient()
  const title = formData.get('title') as string
  const url = formData.get('url') as string

  // Prevent empty submissions
  if (!url || !title) return

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return 

  // Insert into the database
  await supabase.from('bookmarks').insert({ 
    title, 
    url, 
    user_id: user.id 
  })

  // Purge the cache so the page shows the new data
  revalidatePath('/')
}

export async function deleteBookmark(id: string) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return 

  // Match both ID and user_id for safety (RLS also handles this)
  await supabase.from('bookmarks').delete().match({ id, user_id: user.id })
  
  revalidatePath('/')
}