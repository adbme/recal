import { useState, useEffect } from 'react'
export type NoteType = 'flashcard' | 'recap';

export type Note = {
  id: string;
  type: NoteType;
  title: string;
  content: string;
  image?: string;
  createdAt: number;
  interval: number;
  repetition: number;
  easeFactor: number;
  nextReview: number;
};

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('brain-cache-notes');
    if (saved) setNotes(JSON.parse(saved));
  }, []);

const addNote = (noteData: Partial<Note>) => {
  const newNote: Note = {
    id: crypto.randomUUID(),
    type: 'flashcard',
    title: '',
    content: '',
    createdAt: Date.now(),
    interval: 0,
    repetition: 0,
    easeFactor: 2.5,
    nextReview: Date.now(),
    ...noteData,
  };
  
  const updated = [newNote, ...notes];
  saveAndSet(updated);
};

  const updateNote = (id: string, sm2Data: Partial<Note>) => {
    const updated = notes.map(n => n.id === id ? { ...n, ...sm2Data } : n);
    saveAndSet(updated);
  };

  const saveAndSet = (newNotes: Note[]) => {
    setNotes(newNotes);
    localStorage.setItem('brain-cache-notes', JSON.stringify(newNotes));
  };

  return { notes, addNote, updateNote };
}

export const getNotes = (): Note[] => {
  const saved = localStorage.getItem('brain-cache-notes');  
  return saved ? JSON.parse(saved) : [];
};