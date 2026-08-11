import { create } from "zustand";

export type AppId =
  | "about"
  | "experience"
  | "projects"
  | "skills"
  | "terminal"
  | "achievements"
  | "contact"
  | "resume";

export interface WindowState {
  id: AppId;
  title: string;
  iconName: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
  minSize: { width: number; height: number };
}

interface WindowManagerStore {
  windows: Record<AppId, WindowState>;
  activeAppId: AppId | null;
  maxZIndex: number;
  startMenuOpen: boolean;
  activeWallpaper: string;

  openWindow: (id: AppId) => void;
  closeWindow: (id: AppId) => void;
  minimizeWindow: (id: AppId) => void;
  maximizeWindow: (id: AppId) => void;
  focusWindow: (id: AppId) => void;
  updatePosition: (id: AppId, position: { x: number; y: number }) => void;
  updateSize: (id: AppId, size: { width: number; height: number }) => void;
  toggleStartMenu: (open?: boolean) => void;
  setWallpaper: (wallpaper: string) => void;
}

const defaultWindows: Record<AppId, WindowState> = {
  about: {
    id: "about",
    title: "About Me.app",
    iconName: "User",
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: 10,
    position: { x: 60, y: 50 },
    size: { width: 620, height: 480 },
    minSize: { width: 400, height: 350 },
  },
  experience: {
    id: "experience",
    title: "Experience.app",
    iconName: "Briefcase",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 5,
    position: { x: 120, y: 70 },
    size: { width: 720, height: 520 },
    minSize: { width: 450, height: 400 },
  },
  projects: {
    id: "projects",
    title: "Projects.app",
    iconName: "FolderGit2",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 4,
    position: { x: 160, y: 90 },
    size: { width: 780, height: 540 },
    minSize: { width: 480, height: 400 },
  },
  skills: {
    id: "skills",
    title: "Skills & System Specs.app",
    iconName: "Cpu",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 3,
    position: { x: 200, y: 100 },
    size: { width: 700, height: 500 },
    minSize: { width: 450, height: 380 },
  },
  terminal: {
    id: "terminal",
    title: "Ask Atishay (AI Assistant).app",
    iconName: "Terminal",
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    zIndex: 12,
    position: { x: 420, y: 80 },
    size: { width: 680, height: 520 },
    minSize: { width: 420, height: 380 },
  },
  achievements: {
    id: "achievements",
    title: "Achievements.app",
    iconName: "Trophy",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 2,
    position: { x: 220, y: 120 },
    size: { width: 560, height: 420 },
    minSize: { width: 380, height: 300 },
  },
  contact: {
    id: "contact",
    title: "Contact.app",
    iconName: "Mail",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 1,
    position: { x: 250, y: 140 },
    size: { width: 540, height: 440 },
    minSize: { width: 380, height: 320 },
  },
  resume: {
    id: "resume",
    title: "Resume.pdf",
    iconName: "FileText",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 1,
    position: { x: 180, y: 60 },
    size: { width: 720, height: 600 },
    minSize: { width: 480, height: 400 },
  },
};

export const useWindowManager = create<WindowManagerStore>((set, get) => ({
  windows: defaultWindows,
  activeAppId: "terminal",
  maxZIndex: 15,
  startMenuOpen: false,
  activeWallpaper: "cyberpunk",

  openWindow: (id: AppId) => {
    const state = get();
    const newZIndex = state.maxZIndex + 1;
    set((s) => ({
      maxZIndex: newZIndex,
      activeAppId: id,
      startMenuOpen: false,
      windows: {
        ...s.windows,
        [id]: {
          ...s.windows[id],
          isOpen: true,
          isMinimized: false,
          zIndex: newZIndex,
        },
      },
    }));
  },

  closeWindow: (id: AppId) => {
    set((s) => ({
      activeAppId: s.activeAppId === id ? null : s.activeAppId,
      windows: {
        ...s.windows,
        [id]: {
          ...s.windows[id],
          isOpen: false,
          isMinimized: false,
        },
      },
    }));
  },

  minimizeWindow: (id: AppId) => {
    set((s) => ({
      activeAppId: s.activeAppId === id ? null : s.activeAppId,
      windows: {
        ...s.windows,
        [id]: {
          ...s.windows[id],
          isMinimized: true,
        },
      },
    }));
  },

  maximizeWindow: (id: AppId) => {
    set((s) => ({
      windows: {
        ...s.windows,
        [id]: {
          ...s.windows[id],
          isMaximized: !s.windows[id].isMaximized,
        },
      },
    }));
  },

  focusWindow: (id: AppId) => {
    const state = get();
    if (state.activeAppId === id && !state.windows[id].isMinimized) return;
    const newZIndex = state.maxZIndex + 1;
    set((s) => ({
      maxZIndex: newZIndex,
      activeAppId: id,
      windows: {
        ...s.windows,
        [id]: {
          ...s.windows[id],
          isMinimized: false,
          zIndex: newZIndex,
        },
      },
    }));
  },

  updatePosition: (id: AppId, position: { x: number; y: number }) => {
    set((s) => ({
      windows: {
        ...s.windows,
        [id]: {
          ...s.windows[id],
          position,
        },
      },
    }));
  },

  updateSize: (id: AppId, size: { width: number; height: number }) => {
    set((s) => ({
      windows: {
        ...s.windows,
        [id]: {
          ...s.windows[id],
          size,
        },
      },
    }));
  },

  toggleStartMenu: (open) => {
    set((s) => ({
      startMenuOpen: open !== undefined ? open : !s.startMenuOpen,
    }));
  },

  setWallpaper: (wallpaper) => {
    set({ activeWallpaper: wallpaper });
  },
}));
