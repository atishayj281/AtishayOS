import React from "react";
import {
  User,
  Briefcase,
  FolderGit2,
  Cpu,
  Terminal,
  Trophy,
  Mail,
  FileText,
  type LucideIcon,
} from "lucide-react";
import type { AppId } from "@/store/useWindowManager";
import { AboutApp } from "@/components/apps/AboutApp";
import { ExperienceApp } from "@/components/apps/ExperienceApp";
import { ProjectsApp } from "@/components/apps/ProjectsApp";
import { SkillsApp } from "@/components/apps/SkillsApp";
import { TerminalApp } from "@/components/apps/TerminalApp";
import { AchievementsApp } from "@/components/apps/AchievementsApp";
import { ContactApp } from "@/components/apps/ContactApp";
import { ResumeApp } from "@/components/apps/ResumeApp";

export interface AppDefinition {
  id: AppId;
  title: string;
  shortName: string;
  description: string;
  icon: LucideIcon;
  badge?: string;
  mobileColor: string;
  mobileBgColor: string;
  renderContent: (onOpenApp?: (id: AppId) => void) => React.ReactNode;
}

export const APP_REGISTRY: Record<AppId, AppDefinition> = {
  about: {
    id: "about",
    title: "About Me.app",
    shortName: "About Me",
    description: "Profile summary & location",
    icon: User,
    mobileColor: "text-violet-400",
    mobileBgColor: "from-violet-600 to-violet-400",
    renderContent: (onOpenApp) => <AboutApp onOpenApp={onOpenApp} />,
  },
  experience: {
    id: "experience",
    title: "Experience.app",
    shortName: "Experience",
    description: "Nagarro career timeline",
    icon: Briefcase,
    mobileColor: "text-amber-400",
    mobileBgColor: "from-amber-600 to-amber-400",
    renderContent: () => <ExperienceApp />,
  },
  projects: {
    id: "projects",
    title: "Projects.app",
    shortName: "Projects",
    description: "AEGIS & Glasswork platforms",
    icon: FolderGit2,
    mobileColor: "text-emerald-400",
    mobileBgColor: "from-emerald-600 to-emerald-400",
    renderContent: () => <ProjectsApp />,
  },
  skills: {
    id: "skills",
    title: "Skills & System Specs.app",
    shortName: "Skills",
    description: "Tech stack & tools breakdown",
    icon: Cpu,
    mobileColor: "text-sky-400",
    mobileBgColor: "from-sky-600 to-sky-400",
    renderContent: () => <SkillsApp />,
  },
  terminal: {
    id: "terminal",
    title: "Ask Atishay (AI Assistant).app",
    shortName: "Ask AI",
    description: "Interactive RAG & HR assistant",
    icon: Terminal,
    badge: "AI",
    mobileColor: "text-cyan-400",
    mobileBgColor: "from-cyan-600 to-cyan-400",
    renderContent: () => <TerminalApp />,
  },
  achievements: {
    id: "achievements",
    title: "Achievements.app",
    shortName: "Awards",
    description: "Awards & recognitions",
    icon: Trophy,
    mobileColor: "text-yellow-400",
    mobileBgColor: "from-yellow-600 to-yellow-400",
    renderContent: () => <AchievementsApp />,
  },
  contact: {
    id: "contact",
    title: "Contact.app",
    shortName: "Contact",
    description: "Email, LinkedIn, GitHub",
    icon: Mail,
    mobileColor: "text-rose-400",
    mobileBgColor: "from-rose-600 to-rose-400",
    renderContent: () => <ContactApp />,
  },
  resume: {
    id: "resume",
    title: "Resume.pdf",
    shortName: "Resume",
    description: "View / Download resume document",
    icon: FileText,
    badge: "PDF",
    mobileColor: "text-slate-300",
    mobileBgColor: "from-slate-500 to-slate-400",
    renderContent: () => <ResumeApp />,
  },
};

export const DESKTOP_APP_ORDER: AppId[] = [
  "about",
  "experience",
  "projects",
  "skills",
  "terminal",
  "achievements",
  "contact",
  "resume",
];

export const MOBILE_APP_ORDER: AppId[] = [
  "terminal",
  "about",
  "experience",
  "projects",
  "skills",
  "achievements",
  "contact",
  "resume",
];

export function renderRegisteredApp(id: AppId, onOpenApp?: (id: AppId) => void): React.ReactNode {
  return APP_REGISTRY[id]?.renderContent(onOpenApp) ?? null;
}

