"use client";

interface FolderIconProps {
  name: string;
  color: string;
  onClick: () => void;
}

export default function FolderIcon({ name, color, onClick }: FolderIconProps) {
  return (
    <button
      onClick={onClick}
      className="group flex flex-col items-center gap-2 p-4 transition-all hover:scale-105 active:scale-95"
    >
      {/* Folder Icon */}
      <div className="relative">
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
        >
          {/* Folder base */}
          <path
            d="M10 25L20 20H40L45 25H70C72.2091 25 74 26.7909 74 29V65C74 67.2091 72.2091 69 70 69H10C7.79086 69 6 67.2091 6 65V25C6 22.7909 7.79086 21 10 21V25Z"
            fill={color}
            className="transition-all group-hover:brightness-110"
          />
          {/* Folder tab */}
          <path
            d="M20 20L25 25H40L35 20H20Z"
            fill={color}
            className="transition-all group-hover:brightness-110"
            style={{ filter: "brightness(0.85)" }}
          />
          {/* Highlight */}
          <path
            d="M10 25L20 20H40L45 25H70V29H10V25Z"
            fill="white"
            fillOpacity="0.2"
          />
        </svg>
      </div>
      {/* Folder Name */}
      <span className="text-sm font-medium text-gray-800 max-w-[100px] text-center break-words group-hover:text-gray-900 transition-colors">
        {name}
      </span>
    </button>
  );
}
