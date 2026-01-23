"use client";

import Image from "next/image";

type ContactRow = {
  name: string;
  href: string;
  icon: string;
  kind: "Link";
  size: string;
};

export default function ContactContent() {
  const rows: ContactRow[] = [
    {
      name: "@lixu4n on Github",
      href: "https://github.com/lixu4n",
      icon: "/img/icons8-github-51.png",
      kind: "Link",
      size: "3.5GB",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/celesteduguay/",
      icon: "/img/icons8-linkedin-51.png",
      kind: "Link",
      size: "20kb",
    },
    {
      name: "duguay.celeste@gmail.com",
      href: "mailto:duguay.celeste@gmail.com",
      icon: "/img/icons8-mail-25.png",
      kind: "Link",
      size: "45kb",
    },
  ];

  return (
    <div className="w-full h-full bg-white">
      {/* Header: 2 cols on mobile, 3 cols on sm+ */}
      <div className="grid grid-cols-[minmax(0,1fr)_80px] sm:grid-cols-[minmax(0,1fr)_100px_90px] px-4 py-2 text-xs text-black/60 border-b border-black/10 bg-white">
        <div>Name</div>
        <div className="hidden sm:block">Size</div>
        <div className="text-right sm:text-left">Kind</div>
      </div>

      {/* Rows */}
      <div className="divide-y divide-black/5">
        {rows.map((row) => (
          <a
            key={row.name}
            href={row.href}
            target={row.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={row.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            className="grid grid-cols-[minmax(0,1fr)_80px] sm:grid-cols-[minmax(0,1fr)_100px_90px] items-center px-4 py-3 hover:bg-black/[0.03] active:bg-black/[0.05] transition"
          >
            {/* Name */}
            <div className="flex items-center gap-3 min-w-0">
              <Image src={row.icon} alt="" width={18} height={18} draggable={false} />
              <span className="truncate text-sm text-black/85">{row.name}</span>
            </div>

            {/* Size (hidden on small screens) */}
            <div className="hidden sm:block text-sm text-black/35">
              {row.size ?? ""}
            </div>

            {/* Kind */}
            <div className="text-sm text-black/45 text-right sm:text-left">
              {row.kind}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
