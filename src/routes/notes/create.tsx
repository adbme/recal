import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { useNotes } from '@/hooks/useNotes'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { motion } from 'framer-motion'

export const Route = createFileRoute('/notes/create')({
  component: CreateNote,
})

function CreateNote() {
  const navigate = useNavigate()
  const { addNote } = useNotes()
  const [form, setForm] = useState({ title: '', content: '', image: '' })

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => setForm({ ...form, image: reader.result as string })
      reader.readAsDataURL(file)
    }
  }

  const save = () => {
    if (!form.title) return alert("Mets un titre au moins !")
    addNote(form)
    navigate({ to: '/' })
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-[140px] p-8 max-w-md mx-auto space-y-4">
      <h1 className="text-2xl font-bold">Nouvelle Note</h1>
      <Input placeholder="Titre" onChange={(e) => setForm({...form, title: e.target.value})} />
      <Textarea placeholder="Contenu de la note..." onChange={(e) => setForm({...form, content: e.target.value})} />
      
      <div className="border-2 border-dashed p-4 rounded-lg text-center">
        <input type="file" accept="image/*" onChange={handleImage} className="hidden" id="img-up" />
        <label htmlFor="img-up" className="cursor-pointer text-sm">
          {form.image ? "Image prête ✅" : "Upload une image (Optionnel)"}
        </label>
      </div>

      <Button onClick={save} className="w-full">Sauvegarder dans mon cerveau</Button>
    </motion.div>
  )
}