"use client";

import Image from "next/image";

type ContactRow = {
  name: string;
  href: string;
  icon: string; // path in /public (ex: /img/contact/github.png)
  kind: "Link";
  dateModified?: string; // optional
  size?: string; // optional
};

export default function ContactContent() {
  const rows: ContactRow[] = [
    {
      name: "Github",
      href: "https://github.com/lixu4n",
      icon: "/img/icons8-github-51.png",
      kind: "Link",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/celesteduguay/",
      icon: "/img/icons8-linkedin-51.png",
      kind: "Link",
    },
    {
      name: "duguay.celeste@gmail.com",
      href: "mailto:duguay.celeste@gmail.com",
      icon: "/img/icons8-mail-25.png",
      kind: "Link",
    },
  ];

  return (
    <div className="w-full h-full bg-white">
      {/* Table header */}
      <div className="grid grid-cols-[1fr_160px_120px_100px] px-4 py-2 text-xs text-black/60 border-b border-black/10 bg-white">
        <div>Name</div>
        <div>Date Modified</div>
        <div>Size</div>
        <div>Kind</div>
      </div>

      {/* Rows */}
      <div className="divide-y divide-black/5">
        {rows.map((row) => (
          <a
            key={row.name}
            href={row.href}
            target={row.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={row.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            className="grid grid-cols-[1fr_170px_120px_100px] items-center px-4 py-3 hover:bg-black/[0.03] active:bg-black/[0.05] transition"
          >
            {/* Name cell with icon */}
            <div className="flex items-center gap-3 min-w-0">
              <Image
                src={row.icon}
                alt=""
                width={18}
                height={18}
                draggable={false}
              />
              <span className="truncate text-sm text-black/85">{row.name}</span>
            </div>

            <div className="text-sm text-black/35">
              {row.dateModified ?? ""}
            </div>

            <div className="text-sm text-black/35">{row.size ?? ""}</div>

            <div className="text-sm text-black/45">{row.kind}</div>
          </a>
        ))}
      </div>
    </div>
  );
}
