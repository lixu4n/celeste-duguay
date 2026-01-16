"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { Home, Briefcase, FolderOpen, Mail, User } from "lucide-react";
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

  // ✅ Stars generated AFTER mount (no impure calls during render)
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    setStars(
      Array.from({ length: 50 }, () => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        duration: `${2 + Math.random() * 3}s`,
      }))
    );
  }, []);

  const handleLogoClick = () => {
    setWindows([]);
    setActiveWindow(null);
  };

  const folders = [
    { id: "home" as WindowType, name: "Home", icon: Home, color: "bg-blue-500" },
    { id: "about" as WindowType, name: "About", icon: User, color: "bg-indigo-500" },
    { id: "experience" as WindowType, name: "Experience", icon: Briefcase, color: "bg-purple-500" },
    { id: "projects" as WindowType, name: "Projects", icon: FolderOpen, color: "bg-green-500" },
    { id: "contact" as WindowType, name: "Contact", icon: Mail, color: "bg-red-500" },
  ];

  const windowContent: Record<WindowType, ReactNode> = {
    home: <HomeContent />,
    about: <AboutContent />,
    experience: <ExperienceContent />,
    projects: <ProjectsContent />,
    contact: <ContactContent />,
  };

  const openFolder = (folderId: WindowType) => {
    const existingWindow = windows.find((w) => w.id === folderId);

    if (existingWindow) {
      if (existingWindow.isMinimized) {
        minimizeWindow(folderId);
      }
      setActiveWindow(folderId);
      return;
    }

    const newWindow: WindowState = {
      id: folderId,
      x: 150 + windows.length * 30,
      y: 120 + windows.length * 30,
      width: 800,
      height: 600,
      isMaximized: false,
      isMinimized: false,
    };

    setWindows([...windows, newWindow]);
    setActiveWindow(folderId);
  };

  const closeWindow = (windowId: WindowType) => {
    setWindows(windows.filter((w) => w.id !== windowId));
    if (activeWindow === windowId) {
      setActiveWindow(windows.length > 1 ? windows[windows.length - 2].id : null);
    }
  };

  const minimizeWindow = (windowId: WindowType) => {
    setWindows(windows.map((w) => (w.id === windowId ? { ...w, isMinimized: !w.isMinimized } : w)));
  };

  const maximizeWindow = (windowId: WindowType) => {
    setWindows(
      windows.map((w) => {
        if (w.id === windowId) {
          if (w.isMaximized) {
            return { ...w, isMaximized: false, width: 800, height: 600 };
          } else {
            return {
              ...w,
              isMaximized: true,
              width: Math.min(window.innerWidth - 100, 1400),
              height: window.innerHeight - 200,
              x: 50,
              y: 80,
            };
          }
        }
        return w;
      })
    );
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
    <div className="min-h-screen bg-gradient-to-br from-lavender-50 via-blush-50 to-blue-50 relative overflow-hidden">
      {/* Decorative background */}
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
      <Navbar onLogoClick={handleLogoClick} />

      {/* Desktop Content */}
      <div className="relative pt-16 flex flex-col items-center justify-center min-h-[calc(100vh-120px)] pointer-events-none">
        <h1 className="text-5xl font-bold text-sage-700 mb-4 text-center drop-shadow-sm">Welcome</h1>
        <p className="text-sage-600 text-lg mb-12 text-center drop-shadow-sm">Click on a folder to explore</p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 px-8 pointer-events-auto">
          {folders.map((folder) => {
            const Icon = folder.icon;
            return (
              <button
                key={folder.id}
                onClick={() => openFolder(folder.id)}
                className="flex flex-col items-center gap-2 group transition-transform hover:scale-110"
              >
                <div className={`${folder.color} p-6 rounded-2xl shadow-lg group-hover:shadow-xl transition-all`}>
                  <Icon className="w-12 h-12 text-white" />
                </div>
                <span className="text-sage-700 font-medium text-sm drop-shadow-sm">{folder.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Windows */}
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
              left: `${win.x}px`,
              top: `${win.y}px`,
              width: `${win.width}px`,
              height: `${win.height}px`,
              maxWidth: "calc(100vw - 40px)",
              maxHeight: "calc(100vh - 80px)",
            }}
            onClick={() => setActiveWindow(win.id)}
          >
            {/* Title Bar */}
            <div
              className="h-10 bg-gradient-to-b from-gray-100 to-gray-200 border-b border-gray-300 flex items-center px-4 justify-between cursor-move select-none"
              onMouseDown={(e) => handleMouseDown(e, win.id)}
            >
              <div className="flex gap-2">
                <button
                  onClick={() => closeWindow(win.id)}
                  className="window-button w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors"
                  title="Close"
                />
                <button
                  onClick={() => minimizeWindow(win.id)}
                  className="window-button w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors"
                  title="Minimize"
                />
                <button
                  onClick={() => maximizeWindow(win.id)}
                  className="window-button w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors"
                  title="Maximize"
                />
              </div>

              <span className="text-sm font-medium text-gray-700">{folder?.name}</span>
              <div className="w-16" />
            </div>

            {/* Content */}
            <div className="overflow-y-auto bg-white" style={{ height: "calc(100% - 40px)" }}>
              <div className="p-6 md:p-8">{windowContent[win.id]}</div>
            </div>
          </div>
        );
      })}

      {/* Dock */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-50">
        <div className="bg-white bg-opacity-40 backdrop-blur-md rounded-2xl px-4 py-3 flex gap-3 shadow-2xl border border-white border-opacity-50">
          {folders.map((folder) => {
            const Icon = folder.icon;
            const isOpen = windows.some((w) => w.id === folder.id && !w.isMinimized);
            const isMinimized = windows.some((w) => w.id === folder.id && w.isMinimized);

            return (
              <div key={folder.id} className="relative">
                <button
                  onClick={() => {
                    if (isMinimized) {
                      minimizeWindow(folder.id);
                      setActiveWindow(folder.id);
                    } else {
                      openFolder(folder.id);
                    }
                  }}
                  className={`${folder.color} p-3 rounded-xl hover:scale-110 transition-transform shadow-lg relative`}
                  title={folder.name}
                >
                  <Icon className="w-6 h-6 text-white" />
                </button>

                {isOpen && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-gray-700 rounded-full" />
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
  );
}
