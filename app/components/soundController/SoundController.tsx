"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Volume2, VolumeX } from "lucide-react";
import { CINEMATIC_ASSETS } from "@/utilities/portfolio.constant";
import { cn } from "@/lib/utils";

type SoundContextValue = {
  enabled: boolean;
  unlockSound: () => void;
  toggleSound: () => void;
  playClick: () => void;
  playChapter: () => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);

const createAudio = (src: string, options?: { loop?: boolean; volume?: number }) => {
  if (typeof window === "undefined") {
    return null;
  }

  const audio = new Audio(src);
  audio.loop = Boolean(options?.loop);
  audio.volume = options?.volume ?? 0.28;
  audio.preload = "auto";
  return audio;
};

export function SoundProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const [enabled, setEnabled] = useState(false);
  const ambientRef = useRef<HTMLAudioElement | null>(null);
  const clickRef = useRef<HTMLAudioElement | null>(null);
  const chapterRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    ambientRef.current = createAudio(CINEMATIC_ASSETS.audioAmbient, {
      loop: true,
      volume: 0.18,
    });
    clickRef.current = createAudio(CINEMATIC_ASSETS.audioClick, { volume: 0.16 });
    chapterRef.current = createAudio(CINEMATIC_ASSETS.audioChapter, {
      volume: 0.22,
    });

    return () => {
      ambientRef.current?.pause();
      clickRef.current?.pause();
      chapterRef.current?.pause();
    };
  }, []);

  const playOneShot = useCallback((audio: HTMLAudioElement | null) => {
    if (!audio) return;
    audio.currentTime = 0;
    void audio.play().catch(() => undefined);
  }, []);

  const unlockSound = useCallback(() => {
    setEnabled(true);
    if (ambientRef.current) {
      ambientRef.current.currentTime = ambientRef.current.currentTime || 0;
      void ambientRef.current.play().catch(() => undefined);
    }
  }, []);

  const toggleSound = useCallback(() => {
    setEnabled((current) => {
      const next = !current;
      const ambient = ambientRef.current;

      if (ambient) {
        if (next) {
          void ambient.play().catch(() => undefined);
        } else {
          ambient.pause();
        }
      }

      return next;
    });
  }, []);

  const value = useMemo<SoundContextValue>(
    () => ({
      enabled,
      unlockSound,
      toggleSound,
      playClick: () => {
        if (enabled) playOneShot(clickRef.current);
      },
      playChapter: () => {
        if (enabled) playOneShot(chapterRef.current);
      },
    }),
    [enabled, playOneShot, toggleSound, unlockSound]
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error("useSound must be used inside SoundProvider");
  }
  return context;
}

export default function SoundController() {
  const { enabled, toggleSound } = useSound();

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={enabled}
      aria-label={enabled ? "Mute cinematic sound" : "Enable cinematic sound"}
      className={cn(
        "fixed bottom-5 right-5 z-[120] inline-flex h-12 w-12 items-center justify-center rounded-full",
        "cinematic-panel border-clr_text_neutral_light/15 text-clr_text_primary",
        "transition hover:border-clr_text_primary_yellow/60 hover:text-clr_text_primary_yellow"
      )}
    >
      {enabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </button>
  );
}
