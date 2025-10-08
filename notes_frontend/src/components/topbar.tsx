import { component$, $, type PropFunction } from "@builder.io/qwik";

/**
 * PUBLIC_INTERFACE
 * Topbar component with New, Delete buttons and a Search input.
 * Props:
 *  - onNew: handler for creating a new note
 *  - onDelete: handler for deleting current note
 *  - onSearch: handler for search input updates
 *  - canDelete: whether delete is enabled
 */
export interface TopbarProps {
  onNew: PropFunction<() => void>;
  onDelete: PropFunction<() => void>;
  onSearch: PropFunction<(value: string) => void>;
  canDelete?: boolean;
}

export const Topbar = component$<TopbarProps>(({ onNew, onDelete, onSearch, canDelete = false }) => {
  const handleInput = $((ev: Event) => {
    const value = (ev.target as HTMLInputElement).value;
    onSearch(value);
  });

  return (
    <div class="topbar gradient-surface">
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", maxWidth: "1200px", margin: "0 auto" }}>
        <button class="btn" onClick$={onNew} aria-label="Create a new note" title="New note (N)">
          <svg class="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <span class="hide-sm">New</span>
        </button>

        <button class="btn ghost" onClick$={onDelete} disabled={!canDelete} aria-label="Delete selected note" title="Delete note (Del)">
          <svg class="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 7h12M9 7v11m6-11v11M10 4h4l1 3H9l1-3z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <span class="hide-sm">Delete</span>
        </button>

        <div style={{ flex: 1 }} />

        <div style={{ position: "relative", maxWidth: "420px", width: "100%" }}>
          <input
            class="input"
            type="search"
            placeholder="Search notes..."
            onInput$={handleInput}
            aria-label="Search notes"
            style={{ width: "100%", paddingLeft: "2.2rem" }}
          />
          <span aria-hidden="true" style="position:absolute; left:.6rem; top:50%; transform:translateY(-50%); color: var(--ocean-muted);">
            <svg class="icon" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/>
              <path d="M20 20l-3-3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
});
