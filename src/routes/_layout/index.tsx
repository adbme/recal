import { createFileRoute, defer } from "@tanstack/react-router";
import HeroSection from "@/components/recal/hero-section";
import Notes from "@/components/recal/notes";
import { NotesSkeleton } from "@/components/recal/notes-skeleton"; // Import ici
import { getNotes } from "@/hooks/useNotes";
import { Suspense } from "react";

type NoteFilters = {
  query?: string;
};

export const Route = createFileRoute("/_layout/")({
  component: App,
  validateSearch: (search: Record<string, unknown>): NoteFilters => {
    return {
      query: (search.query as string) || undefined,
    };
  },

  loaderDeps: ({ search: { query } }) => ({ query }),

  loader: ({ deps: { query } }) => {
    const allNotes = getNotes();
    const filteredNotes = query ? allNotes.filter((n) =>
          n.title.toLowerCase().includes(query.toLowerCase()),
        )
      : allNotes;

    const notesPromise = Promise.resolve(filteredNotes);

    return {
      notesPromise: defer(notesPromise),
    };
  },
});

function App() {
  const { notesPromise } = Route.useLoaderData();
  const { query } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <div className="h-screen flex max-w-[1400px] flex-col mx-auto mt-[140px]">
      <HeroSection />
      <div className="px-8 mb-4">
        <input
          className="border p-2 rounded w-full bg-card mt-4"
          placeholder="Filtrer les notes..."
          value={query || ""}
          onChange={(e) => {
            navigate({
              search: (prev) => ({
                ...prev,
                query: e.target.value || undefined,
              }),
            });
          }}
        />
      </div>

      <Suspense fallback={<NotesSkeleton />}>
        <Notes promise={notesPromise} />
      </Suspense>
    </div>
  );
}
