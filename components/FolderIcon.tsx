"use client";

import Image from "next/image";

interface FolderIconProps {
  name: string;
  onClick: () => void;
}

export default function FolderIcon({ name, onClick }: FolderIconProps) {
  return (
    <button
      onClick={onClick}
      aria-label={name}
      className="
        group
        flex
        flex-col
        items-center
        gap-2
        p-3
        transition-transform
        hover:scale-105
        active:scale-95
        focus:outline-none
      "
    >
      {/* Folder Icon */}
      <Image
        src="/img/icons8-mac-folder-48.png"
        alt=""
        width={80}
        height={80}
        draggable={false}
        className="
          select-none
          drop-shadow-lg
          transition
          group-hover:drop-shadow-[0_0_14px_rgba(96,165,250,0.7)]
        "
      />

      {/* Folder Name */}
      <span
        className="
          max-w-[120px]
          text-center
          break-words
          text-sm
          font-medium
          text-white/90
          transition-colors
          group-hover:text-white
        "
      >
        {name}
      </span>
    </button>
  );
}
