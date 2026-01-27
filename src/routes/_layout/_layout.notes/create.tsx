import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useNotes } from "@/hooks/useNotes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { ImagePlus, Save } from "lucide-react";

export const Route = createFileRoute("/_layout/_layout/notes/create")({
  component: CreateNote,
});

function CreateNote() {
  const navigate = useNavigate();
  const { addNote } = useNotes();
  const [form, setForm] = useState({ title: "", content: "", image: "" });

  const compressImage = (
    base64Str: string,
    maxWidth = 800,
    maxHeight = 600,
  ): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64Str;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        // Calcul du ratio pour ne pas déformer
        if (width > height) {
          if (width > maxWidth) {
            height *= maxWidth / width;
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width *= maxHeight / height;
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);

        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
    });
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        const compressed = await compressImage(base64);
        setForm({ ...form, image: compressed });
      };
      reader.readAsDataURL(file);
    }
  };

  const save = () => {
    if (!form.title.trim() || !form.content.trim()) {
      return alert(
        "Remplis au moins le titre et le contenu pour ton cerveau !",
      );
    }

    addNote(form);
    navigate({ to: "/" });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-[140px] p-8 max-w-md mx-auto space-y-6"
    >
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Nouvelle Note</h1>
        <p className="text-muted-foreground">
          Ajoute une information à mémoriser à vie.
        </p>
      </div>

      <div className="space-y-4">
        <Input
          placeholder="Titre (ex: Capitale de la France)"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="text-lg font-medium"
        />

        <Textarea
          placeholder="Contenu / Réponse (ex: Paris)"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          className="min-h-[150px] resize-none"
        />

        <div className="relative group">
          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            className="hidden"
            id="img-up"
          />
          <label
            htmlFor="img-up"
            className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-6 cursor-pointer transition-colors
              ${form.image ? "border-primary bg-primary/5" : "border-muted-foreground/20 hover:border-primary/50"}`}
          >
            {form.image ? (
              <div className="space-y-2 text-center">
                <img
                  src={form.image}
                  alt="Preview"
                  className="w-20 h-20 object-cover mx-auto rounded-lg mb-2"
                />
                <p className="text-sm font-medium text-primary">
                  Image prête ✅
                </p>
              </div>
            ) : (
              <>
                <ImagePlus className="w-8 h-8 text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  Ajouter une image illustrative
                </p>
              </>
            )}
          </label>
        </div>
      </div>

      <Button
        onClick={save}
        className="w-full h-12 text-lg font-semibold shadow-lg shadow-primary/20"
      >
        <Save className="mr-2 h-5 w-5" /> Sauvegarder dans mon cerveau
      </Button>
    </motion.div>
  );
}
