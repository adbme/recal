import { createFileRoute, defer } from "@tanstack/react-router";
import HeroSection from "@/components/recal/hero-section";
import Notes from "@/components/recal/notes";
import { NotesSkeleton } from "@/components/recal/notes-skeleton"; // Import ici
import { getNotes } from "@/hooks/useNotes";
import { Suspense } from "react";

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const Route = createFileRoute("/")({
  component: App,
  loader: () => {
const notesPromise = Promise.resolve().then(() => getNotes());

    return {
      notesPromise: defer(notesPromise),
    };
  },
});

function App() {
  const { notesPromise } = Route.useLoaderData();

  return (
    <div className="h-screen flex max-w-[1400px] flex-col mx-auto mt-[140px]">
      <HeroSection />

      <Suspense fallback={<NotesSkeleton />}>
        <Notes promise={notesPromise} />
      </Suspense>
    </div>
  );
}