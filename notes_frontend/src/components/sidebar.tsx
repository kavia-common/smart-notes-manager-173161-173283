import { component$, type PropFunction } from "@builder.io/qwik";

/**
 * PUBLIC_INTERFACE
 * Sidebar component showing a list of notes.
 * Props:
 *  - notes: array of notes to display
 *  - activeId: currently selected note id
 *  - onSelect: handler when a note is selected
 */
export interface NoteListItem {
  id: string;
  title: string;
  content: string;
  updatedAt: number;
}

export interface SidebarProps {
  notes: NoteListItem[];
  activeId?: string | null;
  onSelect: PropFunction<(id: string) => void>;
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export const Sidebar = component$<SidebarProps>(({ notes, activeId, onSelect }) => {
  return (
    <aside class="sidebar" aria-label="Notes list">
      <div class="sidebar-header">
        <h2 style={{ margin: 0, fontSize: "1rem" }}>Notes</h2>
        <span class="badge">{notes.length} total</span>
      </div>
      <div class="sidebar-list" role="list">
        {notes.length === 0 && (
          <div class="card" style={{ padding: ".8rem", color: "var(--ocean-muted)" }}>
            No notes found. Create a new note to get started.
          </div>
        )}
        {notes.map((n) => {
          const isActive = n.id === activeId;
          const preview =
            (n.content || "").trim().slice(0, 80).replace(/\n+/g, " ") || "No content yet…";
          return (
            <button
              key={n.id}
              class={["note-item", isActive ? "active" : ""].join(" ")}
              role="listitem"
              onClick$={() => onSelect(n.id)}
              aria-pressed={isActive}
              aria-label={`Open note ${n.title || "Untitled"}`}
            >
              <h3 class="note-title">{n.title || "Untitled"}</h3>
              <p class="note-preview">
                {preview}
                <span style="float:right">{timeAgo(n.updatedAt)}</span>
              </p>
            </button>
          );
        })}
      </div>
    </aside>
  );
});
