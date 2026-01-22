"use client";

import { useMemo, useState } from "react";

type NoteId = "about" | "skills";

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
        id: "skills",
        title: "Skills",
        preview: "No additional text",
        dateLabel: "Today",
        timeLabel: "10:14 PM",
        body: `## Skills

**Frontend**
- Next.js, React, Tailwind
- UI polish, animations, accessibility

**Engineering**
- TypeScript/JavaScript
- APIs, state management, clean code

**Data / Platforms**
- Python, SQL
- Automation + tooling
`,
      },
      {
        id: "about",
        title: "About Me",
        preview: "No additional text",
        dateLabel: "Today",
        timeLabel: "10:13 PM",
        body: `## About Me

Hi, I’m Celeste — I like building calm, beautiful interfaces that make complex things feel simple.

I’m especially into:
- product-minded engineering
- clean UI + thoughtful details
- systems that are easy to use and hard to break
`,
      },
    ],
    []
  );

  const [selectedId, setSelectedId] = useState<NoteId>("skills");
  const selected = notes.find((n) => n.id === selectedId)!;

  return (
    <div className="w-full h-[520px] rounded-2xl overflow-hidden border border-black/10 bg-white shadow-sm">
      <div className="h-12 px-4 flex items-center justify-between border-b border-black/10 bg-white">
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

      <div className="grid grid-cols-[260px_1fr] h-[calc(520px-48px)]">
        <div className="border-r border-black/10 bg-[#f6f6f7]">
          <div className="px-4 pt-4 pb-2">
            <div className="text-xs font-semibold text-black/50 uppercase tracking-wide">
              Pinned
            </div>
          </div>

          <div className="px-2 pb-3">
            {notes.map((note) => {
              const active = note.id === selectedId;
              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setSelectedId(note.id)}
                  className={[
                    "w-full text-left rounded-xl px-3 py-3 transition",
                    active
                      ? "bg-[#f3d27a]/70"
                      : "hover:bg-black/[0.04] active:bg-black/[0.06]",
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-semibold text-black/90">
                      {note.title}
                    </div>
                    <div className="text-xs text-black/45">{note.timeLabel}</div>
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

        <div className="bg-white">
          <div className="px-6 pt-6 pb-4 border-b border-black/10">
            <div className="text-sm text-black/40">{selected.dateLabel}</div>
            <div className="mt-1 text-3xl font-bold text-black/90">
              {selected.title}
            </div>
          </div>

          <div className="px-6 py-5 h-[calc(100%-88px)] overflow-y-auto">
            <MarkdownLike text={selected.body} />
          </div>
        </div>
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

function MarkdownLike({ text }: { text: string }) {
  const lines = text.trim().split("\n");

  return (
    <div className="text-[15px] leading-7 text-black/80">
      {lines.map((raw, idx) => {
        const line = raw.trimEnd();

        if (line.startsWith("## ")) {
          return (
            <h3 key={idx} className="text-xl font-semibold text-black/90 mt-2">
              {line.replace("## ", "")}
            </h3>
          );
        }

        if (line.startsWith("- ")) {
          return (
            <div key={idx} className="flex gap-2">
              <span className="mt-[10px] w-1.5 h-1.5 rounded-full bg-black/40" />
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
