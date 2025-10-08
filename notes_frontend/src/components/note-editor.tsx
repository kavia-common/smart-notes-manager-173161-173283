import { component$, type PropFunction } from "@builder.io/qwik";

/**
 * PUBLIC_INTERFACE
 * NoteEditor allows editing title and content of the current note.
 * Props:
 *  - title: current title
 *  - content: current markdown/plain content
 *  - updatedAt: timestamp
 *  - onChangeTitle: handler for title change
 *  - onChangeContent: handler for content change
 */
export interface NoteEditorProps {
  title: string;
  content: string;
  updatedAt: number;
  onChangeTitle: PropFunction<(v: string) => void>;
  onChangeContent: PropFunction<(v: string) => void>;
}

export const NoteEditor = component$<NoteEditorProps>(
  ({ title, content, updatedAt, onChangeTitle, onChangeContent }) => {
    return (
      <section class="editor" aria-label="Note editor">
        <input
          class="editor-title"
          placeholder="Title"
          value={title}
          onInput$={(e) => onChangeTitle((e.target as HTMLInputElement).value)}
          aria-label="Note title"
        />
        <textarea
          class="editor-content"
          placeholder="Write your note in plain text or Markdown…"
          value={content}
          onInput$={(e) => onChangeContent((e.target as HTMLTextAreaElement).value)}
          aria-label="Note content"
        />
        <div class="editor-footer">
          <span>Last updated: {new Date(updatedAt).toLocaleString()}</span>
          <span class="badge">Autosaved</span>
        </div>
      </section>
    );
  },
);
