import { useState, useEffect } from 'react'

export type Note = {
  id: string
  title: string
  content: string
  image?: string
  createdAt: number
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('brain-cache-notes')
    if (saved) setNotes(JSON.parse(saved))
  }, [])

  const addNote = (note: Omit<Note, 'id' | 'createdAt'>) => {
    const newNote = { ...note, id: crypto.randomUUID(), createdAt: Date.now() }
    const updated = [newNote, ...notes]
    setNotes(updated)
    localStorage.setItem('brain-cache-notes', JSON.stringify(updated))
  }

  return { notes, addNote }
}