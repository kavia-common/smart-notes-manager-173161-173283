import { component$, useStore, useSignal, $, useVisibleTask$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { Topbar } from "~/components/topbar";
import { Sidebar, type NoteListItem } from "~/components/sidebar";
import { NoteEditor } from "~/components/note-editor";

/**
 * PUBLIC_INTERFACE
 * Index route renders the Notes App UI with:
 *  - Topbar actions and search
 *  - Sidebar list with selection
 *  - Main editor with autosave
 * State is persisted to localStorage.
 */
type Note = NoteListItem;

const STORAGE_KEY = "ocean-notes-v1";

export default component$(() => {
  const notes = useStore<Note[]>([]);
  const selectedId = useSignal<string | null>(null);
  const query = useSignal("");

  // Load from localStorage
  useVisibleTask$(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Note[];
        notes.splice(0, notes.length, ...parsed);
        if (parsed.length) {
          selectedId.value = parsed[0].id;
        }
      } else {
        // Seed with one example note
        const seed: Note = {
          id: crypto.randomUUID(),
          title: "Welcome to Ocean Notes",
          content:
            "This is your first note. Use the New button to create more, and start typing to auto-save.\n\n- Search using the field at the top\n- Select notes from the sidebar\n- Edit the title and content on the right",
          updatedAt: Date.now(),
        };
        notes.push(seed);
        selectedId.value = seed.id;
      }
    } catch (e) {
      console.error("Failed to load notes:", e);
    }
  });

  // Persist to localStorage when notes change
  useVisibleTask$(({ track }) => {
    track(() => notes.length);
    track(() => notes.map((n) => `${n.id}:${n.updatedAt}`).join("|"));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  });

  const createNote = $(() => {
    const n: Note = {
      id: crypto.randomUUID(),
      title: "Untitled",
      content: "",
      updatedAt: Date.now(),
    };
    notes.unshift(n);
    selectedId.value = n.id;
  });

  const deleteSelected = $(() => {
    if (!selectedId.value) return;
    const idx = notes.findIndex((n) => n.id === selectedId.value);
    if (idx >= 0) {
      notes.splice(idx, 1);
      selectedId.value = notes[0]?.id ?? null;
    }
  });

  const selectNote = $((id: string) => {
    selectedId.value = id;
  });

  const onSearch = $((value: string) => {
    query.value = value.toLowerCase();
  });

  const filtered = () => {
    const q = query.value.trim();
    if (!q) return notes;
    return notes.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q),
    );
  };

  const updateTitle = $((v: string) => {
    const a = notes.find((n) => n.id === selectedId.value);
    if (!a) return;
    a.title = v;
    a.updatedAt = Date.now();
  });

  const updateContent = $((v: string) => {
    const a = notes.find((n) => n.id === selectedId.value);
    if (!a) return;
    a.content = v;
    a.updatedAt = Date.now();
  });

  // Keyboard shortcuts
  useVisibleTask$(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "n" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        createNote();
      }
      if (e.key === "Delete" || (e.key.toLowerCase() === "backspace" && (e.ctrlKey || e.metaKey))) {
        e.preventDefault();
        deleteSelected();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  });

  const current = notes.find((n) => n.id === selectedId.value) || null;

  return (
    <div class="app-shell">
      <Topbar onNew={createNote} onDelete={deleteSelected} onSearch={onSearch} canDelete={!!current} />
      <div class="content" role="region" aria-label="Notes content area">
        <Sidebar notes={filtered()} activeId={selectedId.value} onSelect={selectNote} />
        {current ? (
          <NoteEditor
            title={current.title}
            content={current.content}
            updatedAt={current.updatedAt}
            onChangeTitle={updateTitle}
            onChangeContent={updateContent}
          />
        ) : (
          <section class="editor card" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ textAlign: "center", color: "var(--ocean-muted)" }}>
              <p>No note selected.</p>
              <button class="btn" onClick$={createNote}>Create your first note</button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
});

export const head: DocumentHead = {
  title: "Ocean Notes",
  meta: [
    {
      name: "description",
      content: "Modern notes app UI built with Qwik and the Ocean Professional theme.",
    },
  ],
};
