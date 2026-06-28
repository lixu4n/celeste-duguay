"use client";

import { useRef, useState, useEffect } from "react";
import type { ReactNode } from "react";
import Image from "next/image";

import Navbar from "@/components/Navbar";
import ExperienceContent from "@/components/ExperienceContent";
import ProjectsContent from "@/components/ProjectsContent";
import ContactContent from "@/components/ContactContent";
import NotesApp from "@/components/NotesApp";

type WindowType = "experience" | "projects" | "contact" | "notes";
type Star = { left: string; top: string; duration: string };

interface WindowState {
  id: WindowType;
  x: number;
  y: number;
  width: number;
  height: number;
  isMaximized: boolean;
  isMinimized: boolean;
}

type Folder = {
  id: WindowType;
  name: string;
  img: string;
  glow: string;
};

function makeStars(count: number): Star[] {
  let seed = 1337;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  return Array.from({ length: count }, () => ({
    left: `${next() * 100}%`,
    top: `${next() * 100}%`,
    duration: `${2 + next() * 3}s`,
  }));
}

export default function MacOSDesktop() {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeWindow, setActiveWindow] = useState<WindowType | null>(null);

  const desktopRef = useRef<HTMLDivElement | null>(null);
  const navbarRef = useRef<HTMLDivElement | null>(null);

  const dragRef = useRef({
    isDragging: false,
    startX: 0,
    startY: 0,
    windowId: null as WindowType | null,
  });

  const [stars] = useState<Star[]>(() => makeStars(50));

  const [isMobile, setIsMobile] = useState(false);
  const [mobileWindow, setMobileWindow] = useState<WindowType | null>(null);
  const [mobileWindowClosing, setMobileWindowClosing] = useState(false);

  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) {
        setMobileWindow(null);
        setMobileWindowClosing(false);
      }
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (mobileWindow && !mobileWindowClosing) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileWindow, mobileWindowClosing]);

  const handleLogoClick = () => {
    setWindows([]);
    setActiveWindow(null);
    setMobileWindow(null);
    setMobileWindowClosing(false);
  };

  const folders: Folder[] = [
    {
      id: "experience",
      name: "Experience",
      img: "/img/icons8-mac-folder-50.png",
      glow: "rgba(196, 218, 177, 0.63)",
    },
    {
      id: "projects",
      name: "Projects",
      img: "/img/icons8-mac-folder-49.png",
      glow: "rgba(224, 150, 188, 0.65)",
    },
    {
      id: "contact",
      name: "Contact",
      img: "/img/icons8-mac-folder-51.png",
      glow: "rgba(139, 219, 208, 0.58)",
    },
    {
      id: "notes",
      name: "Notes",
      img: "/img/icons8-notes-48.png",
      glow: "rgba(234, 231, 167, 0.58)",
    },
  ];

  const windowContent: Record<WindowType, ReactNode> = {
    notes: <NotesApp />,
    experience: <ExperienceContent />,
    projects: <ProjectsContent />,
    contact: <ContactContent />,
  };

  const closeWindow = (windowId: WindowType) => {
    setWindows((prev) => {
      const remaining = prev.filter((w) => w.id !== windowId);
      setActiveWindow((prevActive) => {
        if (prevActive !== windowId) return prevActive;
        return remaining.length ? remaining[remaining.length - 1].id : null;
      });
      return remaining;
    });
  };

  const minimizeWindow = (windowId: WindowType, force?: boolean) => {
    setWindows((prev) =>
      prev.map((w) => {
        if (w.id !== windowId) return w;
        const next = force ?? !w.isMinimized;
        return { ...w, isMinimized: next };
      })
    );
  };

  const maximizeWindow = (windowId: WindowType) => {
    const desktop = desktopRef.current;
    if (!desktop) return;

    const rect = desktop.getBoundingClientRect();
    const navbarH = navbarRef.current?.getBoundingClientRect().height ?? 52;

    setWindows((prev) =>
      prev.map((w) => {
        if (w.id !== windowId) return w;

        if (w.isMaximized) {
          return { ...w, isMaximized: false, width: 800, height: 450 };
        }

        return {
          ...w,
          isMaximized: true,
          x: 0,
          y: navbarH,
          width: rect.width,
          height: rect.height - navbarH,
        };
      })
    );
  };

  const openFolder = (folderId: WindowType) => {
    if (isMobile) {
      setMobileWindowClosing(false);
      setMobileWindow(folderId);
      return;
    }

    const existingWindow = windows.find((w) => w.id === folderId);

    if (existingWindow) {
      if (existingWindow.isMinimized) minimizeWindow(folderId, false);
      setActiveWindow(folderId);
      return;
    }

    const desktop = desktopRef.current?.getBoundingClientRect();
    const baseW = desktop ? Math.min(820, desktop.width - 40) : 800;
    const baseH = desktop ? Math.min(520, desktop.height - 80) : 450;

    const newWindow: WindowState = {
      id: folderId,
      x: 120 + windows.length * 26,
      y: 110 + windows.length * 26,
      width: baseW,
      height: baseH,
      isMaximized: false,
      isMinimized: false,
    };

    setWindows((prev) => [...prev, newWindow]);
    setActiveWindow(folderId);
  };

  const closeMobileWindow = () => {
    setMobileWindowClosing(true);
    setTimeout(() => {
      setMobileWindow(null);
      setMobileWindowClosing(false);
    }, 300);
  };

  const handleMouseDown = (e: React.MouseEvent, windowId: WindowType) => {
    if ((e.target as HTMLElement).closest(".window-button")) return;

    dragRef.current = {
      isDragging: true,
      startX: e.clientX,
      startY: e.clientY,
      windowId,
    };

    setActiveWindow(windowId);

    const handleMouseMove = (evt: MouseEvent) => {
      if (!dragRef.current.isDragging) return;

      const deltaX = evt.clientX - dragRef.current.startX;
      const deltaY = evt.clientY - dragRef.current.startY;

      setWindows((prev) =>
        prev.map((w) => {
          if (w.id === dragRef.current.windowId && !w.isMaximized) {
            return {
              ...w,
              x: Math.max(0, w.x + deltaX),
              y: Math.max(40, w.y + deltaY),
            };
          }
          return w;
        })
      );

      dragRef.current.startX = evt.clientX;
      dragRef.current.startY = evt.clientY;
    };

    const handleMouseUp = () => {
      dragRef.current.isDragging = false;
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-[#fdf2ff] via-[#ede9fe] to-[#e0f2fe] flex items-center justify-center p-0 md:p-6 lg:p-10">
        <div className="w-full md:max-w-[1100px] 2xl:max-w-[1200px] md:rounded-[28px] md:bg-white/25 md:backdrop-blur-xl md:border md:border-white/30 md:shadow-[0_30px_80px_rgba(0,0,0,0.18)]">
          <div
            ref={desktopRef}
            className="relative overflow-hidden md:rounded-[28px] bg-gradient-to-br from-lavender-50 via-blush-50 to-blue-50 min-h-[100dvh] md:min-h-[520px] md:h-[75vh] md:max-h-[780px]"
          >
            {/* Stars */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              {stars.map((star, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-lavender-400 rounded-full"
                  style={{
                    left: star.left,
                    top: star.top,
                    animation: `twinkle ${star.duration} infinite`,
                  }}
                />
              ))}
            </div>

            {/* Navbar */}
            <div ref={navbarRef}>
              <Navbar onLogoClick={handleLogoClick} />
            </div>

            {/* ===== MOBILE HERO ===== */}
            <div className="md:hidden flex flex-col items-center justify-center px-6 pb-28 min-h-[calc(100dvh-44px)]">
              <h1 className="font-bold text-center drop-shadow-sm mb-4 text-[#685c6e] text-[28px] leading-tight">
                Hi, I&apos;m Celeste.
              </h1>
              <p className="text-center drop-shadow-sm text-[#685c6e] text-sm leading-relaxed max-w-[260px]">
                Software Engineer
                <br />
                Building AI tools, full-stack apps,
                <br />
                and developer workflows.
              </p>

            </div>

            {/* ===== DESKTOP CONTENT ===== */}
            <div className="hidden md:flex relative pt-6 flex-col items-center justify-center h-[calc(100%-80px)] pointer-events-none">
              <h1 className="font-bold text-center drop-shadow-sm mb-3 text-[#685c6e] text-3xl sm:text-4xl md:text-5xl">
                Hi I&apos;m Celeste!
              </h1>

              <p className="text-center drop-shadow-sm mb-10 text-[#685c6e] text-sm sm:text-base md:text-lg max-w-xl mx-auto">
                Browse my desktop by clicking on any folder.
              </p>

              {/* Folder column */}
              <div className="absolute left-4 sm:left-10 md:left-16 top-20 sm:top-24 flex flex-col gap-5 sm:gap-6 pointer-events-auto">
                {folders.map((folder) => (
                  <button
                    key={folder.id}
                    onClick={() => openFolder(folder.id)}
                    className="flex flex-col items-center gap-1 group transition-transform"
                    style={{ "--glow": folder.glow } as React.CSSProperties}
                  >
                    <Image
                      src={folder.img}
                      alt=""
                      width={64}
                      height={64}
                      draggable={false}
                      priority
                      className="drop-shadow-lg transition-[filter] duration-200 [filter:drop-shadow(0_0_0px_transparent)] group-hover:[filter:drop-shadow(0_0_14px_var(--glow))]"
                    />
                    <span className="text-[#685c6e] font-medium text-xs drop-shadow-sm">
                      {folder.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop windows */}
            <div className="hidden md:contents">
              {windows.map((win) => {
                const folder = folders.find((f) => f.id === win.id);
                const isActive = activeWindow === win.id;

                if (win.isMinimized) return null;

                return (
                  <div
                    key={win.id}
                    className={`absolute bg-white overflow-hidden transition-all ${
                      win.isMaximized ? "rounded-none" : "rounded-lg"
                    } ${isActive ? "shadow-2xl z-40" : "shadow-lg z-30"}`}
                    style={{
                      left: win.x,
                      top: win.y,
                      width: win.width,
                      height: win.height,
                      maxWidth: win.isMaximized
                        ? "100%"
                        : "calc(100% - 24px)",
                      maxHeight: win.isMaximized
                        ? "100%"
                        : "calc(100% - 24px)",
                    }}
                    onClick={() => setActiveWindow(win.id)}
                  >
                    {/* Title bar */}
                    <div
                      className="h-10 bg-[#F3F4F6] border-b border-black/10 flex items-center px-4 justify-between cursor-move select-none"
                      onMouseDown={(e) => handleMouseDown(e, win.id)}
                    >
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          className="window-button p-1 rounded-full"
                          onMouseDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            closeWindow(win.id);
                          }}
                          title="Close"
                        >
                          <span className="block w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors" />
                        </button>

                        <button
                          type="button"
                          className="window-button p-1 rounded-full"
                          onMouseDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            minimizeWindow(win.id, true);
                            setActiveWindow((prev) =>
                              prev === win.id ? null : prev
                            );
                          }}
                          title="Minimize"
                        >
                          <span className="block w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors" />
                        </button>

                        <button
                          type="button"
                          className="window-button p-1 rounded-full"
                          onMouseDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            maximizeWindow(win.id);
                          }}
                          title="Maximize"
                        >
                          <span className="block w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors" />
                        </button>
                      </div>

                      <span className="text-sm font-medium text-gray-700">
                        {folder?.name}
                      </span>
                      <div className="w-16" />
                    </div>

                    {/* Content */}
                    <div className="bg-white h-[calc(100%-40px)]">
                      <div
                        className={
                          win.id === "notes"
                            ? "h-full p-0"
                            : "h-full p-6 md:p-8 overflow-y-auto"
                        }
                      >
                        {win.id === "notes" ? (
                          windowContent[win.id]
                        ) : (
                          <div className="h-full overflow-y-auto">
                            {windowContent[win.id]}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Desktop dock */}
            <div className="hidden md:block absolute bottom-4 left-1/2 -translate-x-1/2 z-50">
              <div className="bg-white/40 backdrop-blur-md rounded-2xl px-4 py-3 flex gap-3 shadow-2xl border border-white/50">
                {folders.map((folder) => {
                  const isOpen = windows.some(
                    (w) => w.id === folder.id && !w.isMinimized
                  );
                  const isMinimized = windows.some(
                    (w) => w.id === folder.id && w.isMinimized
                  );

                  return (
                    <div key={folder.id} className="relative">
                      <button
                        onClick={() => {
                          if (isMinimized) {
                            minimizeWindow(folder.id, false);
                            setActiveWindow(folder.id);
                          } else {
                            openFolder(folder.id);
                          }
                        }}
                        className="p-2 rounded-xl hover:scale-110 transition-transform bg-white/30 shadow-lg"
                        title={folder.name}
                      >
                        <Image
                          src={folder.img}
                          alt=""
                          width={32}
                          height={32}
                          draggable={false}
                        />
                      </button>

                      {(isOpen || isMinimized) && (
                        <div
                          className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${
                            isOpen ? "bg-gray-700" : "bg-gray-400"
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <style jsx>{`
              @keyframes twinkle {
                0%,
                100% {
                  opacity: 0.2;
                }
                50% {
                  opacity: 1;
                }
              }
            `}</style>
          </div>
        </div>
      </div>

      {/* ===== MOBILE DOCK (fixed, always visible on top) ===== */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-[70] px-4"
        style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
      >
        <div className="bg-white/50 backdrop-blur-xl rounded-2xl px-2 py-2 flex justify-around shadow-2xl border border-white/50 mx-auto max-w-[340px]">
          {folders.map((folder) => {
            const isActive = mobileWindow === folder.id;
            return (
              <button
                key={folder.id}
                onClick={() => openFolder(folder.id)}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl active:scale-95 transition-all ${
                  isActive ? "bg-white/60 shadow-md scale-105" : ""
                }`}
                title={folder.name}
              >
                <Image
                  src={folder.img}
                  alt={folder.name}
                  width={40}
                  height={40}
                  draggable={false}
                />
                <span className="text-[10px] font-medium text-[#685c6e]">
                  {folder.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ===== MOBILE FULLSCREEN WINDOW ===== */}
      {mobileWindow && (
        <div
          className={`md:hidden fixed inset-0 z-[60] bg-white flex flex-col ${
            mobileWindowClosing ? "animate-slide-down" : "animate-slide-up"
          }`}
        >
          {/* Header */}
          <div className="h-12 bg-[#F3F4F6]/95 backdrop-blur-sm border-b border-black/10 flex items-center px-4 justify-between shrink-0">
            <button
              onClick={closeMobileWindow}
              className="text-[#007AFF] text-[15px] font-medium flex items-center gap-0.5"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back
            </button>
            <span className="text-[15px] font-semibold text-gray-800">
              {folders.find((f) => f.id === mobileWindow)?.name}
            </span>
            <div className="w-14" />
          </div>

          {/* Content */}
          {mobileWindow === "notes" ? (
            <div className="flex-1 min-h-0">
              {windowContent[mobileWindow]}
            </div>
          ) : (
            <div className="flex-1 min-h-0 overflow-y-auto p-5 pb-28">
              {windowContent[mobileWindow]}
            </div>
          )}
        </div>
      )}
    </>
  );
}
