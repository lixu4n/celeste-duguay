"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";

import Navbar from "@/components/Navbar";
import HomeContent from "@/components/HomeContent";
import ExperienceContent from "@/components/ExperienceContent";
import ProjectsContent from "@/components/ProjectsContent";
import ContactContent from "@/components/ContactContent";
import AboutContent from "@/components/AboutContent";

type WindowType = "home" | "experience" | "projects" | "contact" | "about";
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

export default function MacOSDesktop() {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeWindow, setActiveWindow] = useState<WindowType | null>(null);

  const dragRef = useRef({
    isDragging: false,
    startX: 0,
    startY: 0,
    windowId: null as WindowType | null,
  });

  const [stars] = useState<Star[]>(() =>
    Array.from({ length: 50 }, () => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: `${2 + Math.random() * 3}s`,
    }))
  );

  const handleLogoClick = () => {
    setWindows([]);
    setActiveWindow(null);
  };

  const folderIconSrc = "/img/icons8-mac-folder-48.png";

  const folders = [
    { id: "home" as WindowType, name: "Home", img: folderIconSrc },
    { id: "about" as WindowType, name: "About", img: folderIconSrc },
    { id: "experience" as WindowType, name: "Experience", img: folderIconSrc },
    { id: "projects" as WindowType, name: "Projects", img: folderIconSrc },
    { id: "contact" as WindowType, name: "Contact", img: folderIconSrc },
  ];

  const windowContent: Record<WindowType, ReactNode> = {
    home: <HomeContent />,
    about: <AboutContent />,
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

  //  explicit minimize/restore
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
    setWindows((prev) =>
      prev.map((w) => {
        if (w.id !== windowId) return w;

        if (w.isMaximized) {
          return { ...w, isMaximized: false, width: 800, height: 450 };
        }

        return {
          ...w,
          isMaximized: true,
          width: Math.min(window.innerWidth - 100, 1400),
          height: window.innerHeight - 200,
          x: 50,
          y: 80,
        };
      })
    );
  };

  // Open / restore window
  const openFolder = (folderId: WindowType) => {
    const existingWindow = windows.find((w) => w.id === folderId);

    if (existingWindow) {
      if (existingWindow.isMinimized) {
        minimizeWindow(folderId, false); // restore
      }
      setActiveWindow(folderId);
      return;
    }

    const newWindow: WindowState = {
      id: folderId,
      x: 150 + windows.length * 30,
      y: 120 + windows.length * 30,
      width: 800,
      height: 450,
      isMaximized: false,
      isMinimized: false,
    };

    setWindows((prev) => [...prev, newWindow]);
    setActiveWindow(folderId);
  };

  const handleMouseDown = (e: React.MouseEvent, windowId: WindowType) => {
    // guard: clicking traffic lights shouldn't drag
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
    <div className="min-h-screen bg-gradient-to-br from-[#fdf2ff] via-[#ede9fe] to-[#e0f2fe] flex items-center justify-center p-6 md:p-10">

      {/* OUTER WINDOW (window-inside-window) */}
    <div className="w-full max-w-6xl rounded-[28px] bg-white/25 backdrop-blur-xl border border-white/30 shadow-[0_30px_80px_rgba(0,0,0,0.18)]">

        {/* INNER WINDOW */}
       <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-lavender-50 via-blush-50 to-blue-50">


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

          <Navbar onLogoClick={handleLogoClick} />

          {/* Desktop */}
          <div className="relative pt-6 flex flex-col items-center justify-center min-h-[calc(100vh-220px)] pointer-events-none">
            <h1 className="text-5xl font-bold text-blue-700 mb-4 text-center drop-shadow-sm">
              Hi I&apos;m Celeste!
            </h1>
            <p className="text-sage-600 text-lg mb-12 text-center drop-shadow-sm">
              Click on a folder to explore
            </p>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 px-8 pointer-events-auto">
              {folders.map((folder) => (
                <button
                  key={folder.id}
                  onClick={() => openFolder(folder.id)}
                  className="flex flex-col items-center gap-2 group transition-transform hover:scale-110"
                >
                  <Image
                    src={folder.img}
                    alt=""
                    width={80}
                    height={80}
                    draggable={false}
                    priority
                    className="drop-shadow-lg group-hover:drop-shadow-[0_0_14px_rgba(96,165,250,0.7)]"
                  />
                  <span className="text-sage-700 font-medium text-sm drop-shadow-sm">
                    {folder.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* WINDOWS */}
          {windows.map((win) => {
            const folder = folders.find((f) => f.id === win.id);
            const isActive = activeWindow === win.id;

            if (win.isMinimized) return null;

            return (
              <div
                key={win.id}
                className={`absolute bg-white rounded-lg overflow-hidden transition-all ${
                  isActive ? "shadow-2xl z-40" : "shadow-lg z-30"
                }`}
                style={{
                  left: win.x,
                  top: win.y,
                  width: win.width,
                  height: win.height,
                  maxWidth: "calc(100% - 24px)",
                  maxHeight: "calc(100% - 24px)",
                }}
                onClick={() => setActiveWindow(win.id)}
              >
                {/* Title bar */}
                <div
                  className="h-10 bg-gradient-to-b from-gray-100 to-gray-200 border-b border-gray-300 flex items-center px-4 justify-between cursor-move select-none"
                  onMouseDown={(e) => handleMouseDown(e, win.id)}
                >
                  {/*  Bigger hitboxes so you don't misclick red */}
                  <div className="flex items-center gap-1">
                    {/* Close */}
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

                    {/* Minimize */}
                    <button
                      type="button"
                      className="window-button p-1 rounded-full"
                      onMouseDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        minimizeWindow(win.id, true); // ✅ minimize
                        setActiveWindow((prev) => (prev === win.id ? null : prev));
                      }}
                      title="Minimize"
                    >
                      <span className="block w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors" />
                    </button>

                    {/* Maximize */}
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

                  <span className="text-sm font-medium text-gray-700">{folder?.name}</span>
                  <div className="w-16" />
                </div>

                {/* Content */}
                <div className="overflow-y-auto bg-white h-[calc(100%-40px)]">
                  <div className="p-6 md:p-8">{windowContent[win.id]}</div>
                </div>
              </div>
            );
          })}

          {/* DOCK */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50">
            <div className="bg-white/40 backdrop-blur-md rounded-2xl px-4 py-3 flex gap-3 shadow-2xl border border-white/50">
              {folders.map((folder) => {
                const isOpen = windows.some((w) => w.id === folder.id && !w.isMinimized);
                const isMinimized = windows.some((w) => w.id === folder.id && w.isMinimized);

                return (
                  <div key={folder.id} className="relative">
                    <button
                      onClick={() => {
                        if (isMinimized) {
                          minimizeWindow(folder.id, false); // restore
                          setActiveWindow(folder.id);
                        } else {
                          openFolder(folder.id);
                        }
                      }}
                      className="p-2 rounded-xl hover:scale-110 transition-transform bg-white/30 shadow-lg"
                      title={folder.name}
                    >
                      <Image src={folder.img} alt="" width={32} height={32} draggable={false} />
                    </button>

                    {/* dot shows for open OR minimized (minimized is lighter) */}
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
  );
}
