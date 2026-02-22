"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react";

export enum Phase {
  SELECT = "SELECT",
  INTRO = "INTRO",
  HERO = "HERO",
  VIEW_360 = "VIEW_360"
}

type ExperienceContextValue = {
  phase: Phase;
  selectedModel: string | null;
  selectedColor: string;
  isMobile: boolean;
  setPhase: (phase: Phase) => void;
  setSelectedModel: (modelId: string | null) => void;
  setSelectedColor: (color: string) => void;
  reset: () => void;
};

const STORAGE_KEY = "bikex-session-state";

const ExperienceContext = createContext<ExperienceContextValue | undefined>(undefined);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [phase, setPhaseState] = useState<Phase>(Phase.SELECT);
  const [selectedModel, setSelectedModelState] = useState<string | null>(null);
  const [selectedColor, setSelectedColorState] = useState<string>("#a8b1c3");
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as {
          selectedModel?: string | null;
          selectedColor?: string;
        };
        if (typeof parsed.selectedModel === "string" || parsed.selectedModel === null) {
          setSelectedModelState(parsed.selectedModel ?? null);
        }
        if (typeof parsed.selectedColor === "string") {
          setSelectedColorState(parsed.selectedColor);
        }
      } catch {
        // Ignore corrupted session data.
      }
    }

    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const updateMobile = () => setIsMobile(mediaQuery.matches);
    updateMobile();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", updateMobile);
      return () => mediaQuery.removeEventListener("change", updateMobile);
    }

    mediaQuery.addListener(updateMobile);
    return () => mediaQuery.removeListener(updateMobile);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        selectedModel,
        selectedColor
      })
    );
  }, [selectedModel, selectedColor]);

  const setPhase = useCallback((nextPhase: Phase) => {
    setPhaseState(nextPhase);
  }, []);

  const setSelectedModel = useCallback((modelId: string | null) => {
    setSelectedModelState(modelId);
  }, []);

  const setSelectedColor = useCallback((color: string) => {
    setSelectedColorState(color);
  }, []);

  const reset = useCallback(() => {
    setPhaseState(Phase.SELECT);
    setSelectedModelState(null);
  }, []);

  const value = useMemo<ExperienceContextValue>(
    () => ({
      phase,
      selectedModel,
      selectedColor,
      isMobile,
      setPhase,
      setSelectedModel,
      setSelectedColor,
      reset
    }),
    [phase, selectedModel, selectedColor, isMobile, setPhase, setSelectedModel, setSelectedColor, reset]
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

export function useExperience() {
  const context = useContext(ExperienceContext);
  if (!context) {
    throw new Error("useExperience must be used within ExperienceProvider");
  }
  return context;
}
