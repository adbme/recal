import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BrainCircuit, Sparkles, History } from "lucide-react";
import logoBadge from "../logo-badge.png";
import HeroSection from "@/components/recal/hero-section";
import { useNotes } from "@/hooks/useNotes";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  const { notes } = useNotes();

  return (
    <div className="h-screen flex max-w-[1400px] flex-col mx-auto mt-[140px]">
      <HeroSection />

      <div className="flex-1 p-8 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {notes.map((note) => (
            <Link
              key={note.id}
              to="/notes/$id"
              params={{ id: note.id }}
              className="block transition-transform hover:scale-[1.02]"
            >
              <div className="border rounded-lg p-4 shadow-sm bg-card h-full">
                {note.image && (
                  <img
                    src={note.image}
                    alt=""
                    className="mb-4 rounded h-32 w-full object-cover"
                  />
                )}
                <h2 className="text-lg font-bold truncate">{note.title}</h2>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {note.content}
                </p>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
