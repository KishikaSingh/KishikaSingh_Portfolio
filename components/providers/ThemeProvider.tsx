"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";
type InstanceState = "running" | "stopped" | "rebooting" | "terminating";

interface ThemeContextType {
  theme: Theme;
  reducedMotion: boolean;
  instanceState: InstanceState;
  toggleTheme: () => void;
  toggleReducedMotion: () => void;
  setInstanceState: (state: InstanceState) => void;
  triggerReboot: () => void;
  triggerTerminate: () => void;
  terminateDialog: boolean;
  setTerminateDialog: (open: boolean) => void;
  isBlackout: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [instanceState, setInstanceState] = useState<InstanceState>("running");
  const [terminateDialog, setTerminateDialog] = useState<boolean>(false);
  const [isBlackout, setIsBlackout] = useState<boolean>(false);

  // Sync theme with HTML data-theme attribute
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
  }, [theme]);

  // Sync system reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setReducedMotion(true);
    }
  }, []);

  // Sync instance state with body class for visual storytelling
  useEffect(() => {
    if (instanceState === "stopped") {
      document.body.classList.add("instance-stopped");
    } else {
      document.body.classList.remove("instance-stopped");
    }
  }, [instanceState]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const toggleReducedMotion = () => {
    setReducedMotion((prev) => !prev);
  };

  const triggerReboot = () => {
    setInstanceState("rebooting");
    setTimeout(() => {
      setInstanceState("running");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1200);
  };

  const triggerTerminate = () => {
    setTerminateDialog(false);
    setIsBlackout(true);
    setInstanceState("terminating");

    setTimeout(() => {
      setIsBlackout(false);
      setInstanceState("running");
    }, 3200);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        reducedMotion,
        instanceState,
        toggleTheme,
        toggleReducedMotion,
        setInstanceState,
        triggerReboot,
        triggerTerminate,
        terminateDialog,
        setTerminateDialog,
        isBlackout,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
