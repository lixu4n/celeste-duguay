"use client";

import { useMemo, useState } from "react";

type NoteId = "about" | "skills" | "other";

type Note = {
  id: NoteId;
  title: string;
  preview: string;
  dateLabel: string;
  timeLabel: string;
  body: string;
};

export default function NotesApp() {
  const notes = useMemo<Note[]>(
    () => [
      {
        id: "about",
        title: "About Me",
        preview: "Hi, I'm Celeste",
        dateLabel: "Today",
        timeLabel: "12:34 PM",
        body: `## Hi, I'm Celeste

I graduated from the University of Ottawa with a Honours BSc. specialized in Computer Science & Minor in Digital Humanities.

I enjoy working on platforms, automation, and tools that make complex workflows feel simple and human!

**I’m especially into:**
📎 product-minded engineering
📎 thoughtful details
📎 building systems that are easy to use and hard to break

`,
      },
      {
        id: "skills",
        title: "Tech Skills",
        preview: "My tech stack",
        dateLabel: "Today",
        timeLabel: "2:22 PM",
        body: `## Skills

I'm always learning something new but my current tech stack looks like:

🚀 Python, Java, SAS, SQL (Postgres)
💻 React, Next.js, HTML/CSS, TypeScript/JavaScript, Tailwind, Flask
💡 Kubernetes, Docker, SAS Viya
`,
      },
      {
        id: "other",
        title: "Miscs",
        preview: "Miscellaneous",
        dateLabel: "Today",
        timeLabel: "11:11 AM",
        body: `## Other things I care about

Outside of work I enjoy:

🧠 Playing Chess (Let's play! @pierreiq300 on Chess.com)
✍️ Crocheting, creating and reading
💪 Playing volley-ball and going to the gym
`,
      },
    ],
    []
  );

  const [selectedId, setSelectedId] = useState<NoteId>("about");
  const selected = notes.find((n) => n.id === selectedId)!;

  return (
    // Fill the parent window
    <div className="w-full h-full overflow-hidden bg-white">
      {/* Toolbar */}
      <div className="h-12 px-3 sm:px-4 flex items-center justify-between border-b border-black/10 bg-white">
        <div className="flex items-center gap-2">
          <ToolbarButton label="List" />
          <ToolbarButton label="Grid" />
        </div>

        <div className="flex items-center gap-2">
          <ToolbarButton label="Trash" />
          <ToolbarButton label="Edit" />
          <ToolbarButton label="Aa" />
          <ToolbarButton label="Share" />
        </div>
      </div>

      {/* Responsive main layout:
          - Mobile: sidebar becomes a compact horizontal strip
          - md+: classic two-column Notes layout */}
      <div className="h-[calc(100%-48px)] min-h-0 flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="bg-[#f6f6f7] border-b md:border-b-0 md:border-r border-black/10 shrink-0">
          {/* Header label */}
          <div className="px-3 pt-3 pb-2">
            <div className="text-xs font-semibold text-black/50 uppercase tracking-wide">
              Pinned
            </div>
          </div>

          {/* Mobile: horizontal list (small height), Desktop: vertical list */}
          <div className="px-2 pb-3 md:pb-4">
            <div className="flex md:flex-col gap-2 md:gap-2 overflow-x-auto md:overflow-x-visible">
              {notes.map((note) => {
                const active = note.id === selectedId;

                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => setSelectedId(note.id)}
                    className={[
                      "flex-shrink-0 md:flex-shrink md:w-full text-left rounded-xl transition",
                      "px-3 py-2 md:px-3 md:py-3",
                      active
                        ? "bg-[#f3d27a]/70"
                        : "bg-white/60 hover:bg-black/[0.04] active:bg-black/[0.06]",
                      // Mobile width so you can read titles
                      "w-[170px] sm:w-[200px] md:w-auto",
                      "border border-black/5 md:border-none",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-semibold text-black/90 truncate">
                        {note.title}
                      </div>
                      <div className="text-xs text-black/45 hidden sm:block">
                        {note.timeLabel}
                      </div>
                    </div>

                    <div className="mt-1 text-sm text-black/55 line-clamp-1">
                      {note.preview}
                    </div>

                    <div className="mt-1 text-xs text-black/35 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1">
                        <span className="w-4 h-4 rounded-[4px] bg-white border border-black/10" />
                        Notes
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Note viewer */}
        <section className="bg-white min-h-0 flex-1 flex flex-col min-w-0">
          {/* Header */}
          <div className="px-4 sm:px-6 pt-4 sm:pt-6 pb-3 sm:pb-4 border-b border-black/10 shrink-0">
            <div className="text-sm text-black/40">{selected.dateLabel}</div>
            <div className="mt-1 text-2xl sm:text-3xl font-bold text-black/90">
              {selected.title}
            </div>
          </div>

          {/* scrollable content area adn added more space for better view */}
       <div className="flex-1 min-h-0 overflow-y-auto">
  <div className="px-5 sm:px-8 py-6 pb-20">
    <MarkdownLike text={selected.body} />
  </div>
</div>

        </section>
      </div>
    </div>
  );
}

function ToolbarButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => {}}
      className="px-3 py-1.5 rounded-lg text-sm text-black/60 border border-black/10 bg-white hover:bg-black/[0.03] active:bg-black/[0.06]"
      aria-label={label}
      title={label}
    >
      {label}
    </button>
  );
}

/**
 * Tiny markdown-ish renderer (dependency-free):
 * - ## headings
 * - **bold**
 * - bullet lines starting with "- "
 */
function MarkdownLike({ text }: { text: string }) {
  const lines = text.trim().split("\n");

  return (
    <div className="text-[17px] sm:text-[18px] leading-8 text-black/80">
      {lines.map((raw, idx) => {
        const line = raw.trimEnd();

        if (line.startsWith("## ")) {
          return (
            <h3 key={idx} className="text-2xl font-semibold text-black/90 mt-2">
              {line.replace("## ", "")}
            </h3>
          );
        }

        if (line.startsWith("- ")) {
          return (
            <div key={idx} className="flex gap-2">
              <span className="mt-[12px] w-1.5 h-1.5 rounded-full bg-black/40" />
              <span>{renderBold(line.replace("- ", ""))}</span>
            </div>
          );
        }

        if (!line) return <div key={idx} className="h-3" />;

        return (
          <p key={idx} className="mt-1">
            {renderBold(line)}
          </p>
        );
      })}
    </div>
  );
}

function renderBold(s: string) {
  const parts = s.split("**");
  if (parts.length === 1) return s;

  return parts.map((p, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-black/90">
        {p}
      </strong>
    ) : (
      <span key={i}>{p}</span>
    )
  );
}
