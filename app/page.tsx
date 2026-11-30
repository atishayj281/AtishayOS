"use client";

import React, { useState, useEffect } from "react";
import { TopBar } from "@/components/os/TopBar";
import { Desktop } from "@/components/os/Desktop";
import { Taskbar } from "@/components/os/Taskbar";
import { StartMenu } from "@/components/os/StartMenu";
import { BootScreen } from "@/components/os/BootScreen";
import { Window } from "@/components/os/Window";
import { MobileLayout } from "@/components/mobile/MobileLayout";
import { useWindowManager, AppId } from "@/store/useWindowManager";
import { renderRegisteredApp } from "@/lib/appRegistry";

export default function Home() {
  const [booting, setBooting] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const { windows } = useWindowManager();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Mobile Fallback Viewport
  if (isMobile) {
    return <MobileLayout />;
  }

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#090d16] flex flex-col font-sans select-none">
      {/* Boot Screen Overlay */}
      {booting && <BootScreen onComplete={() => setBooting(false)} />}

      {/* OS Top Navigation Bar */}
      <TopBar />

      {/* Main OS Desktop Wallpaper Canvas */}
      <Desktop>
        {/* Render Active Windows */}
        {(Object.keys(windows) as AppId[]).map((id) => (
          <Window key={id} id={id}>
            {renderRegisteredApp(id)}
          </Window>
        ))}

        {/* Start Menu Overlay */}
        <StartMenu />
      </Desktop>

      {/* OS Bottom Taskbar Dock */}
      <Taskbar />
    </main>
  );
}
