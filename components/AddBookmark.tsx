'use client'

import { addBookmark } from '@/app/actions'
import { useRef } from 'react'
import { Plus } from 'lucide-react'

export default function AddBookmark() {
  const formRef = useRef<HTMLFormElement>(null)

  return (
    <form
      action={async (formData) => {
        await addBookmark(formData)
        formRef.current?.reset() // Clear form after success
      }}
      ref={formRef}
      className="mb-8 flex flex-col gap-3 rounded-xl bg-gray-900 p-4 sm:flex-row shadow-lg border border-gray-800"
    >
      <input
        name="title"
        placeholder="Site Title (e.g. GitHub)"
        required
        className="flex-1 rounded-lg bg-gray-950 px-4 py-2.5 text-white border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none placeholder-gray-600 transition"
      />
      <input
        name="url"
        type="url"
        placeholder="https://github.com"
        required
        className="flex-1 rounded-lg bg-gray-950 px-4 py-2.5 text-white border border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none placeholder-gray-600 transition"
      />
      <button
        type="submit"
        className="flex items-center justify-center rounded-lg bg-blue-600 px-6 py-2.5 font-semibold text-white hover:bg-blue-700 transition active:scale-95"
      >
        <Plus className="mr-2 h-5 w-5" /> Add
      </button>
    </form>
  )
}