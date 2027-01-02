"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import {
  Award,
  Briefcase,
  Code2,
  Home,
  Mail,
  Moon,
  Rocket,
  Sun,
  User,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  isSfxEnabled,
  playSwitch,
  playTick,
  setSfxEnabled,
  subscribeSfx,
} from "@/lib/sfx";

const DOCK_ITEMS = [
  { id: "hero", label: "Beranda", href: "#hero", Icon: Home },
  { id: "tentang", label: "Profil", href: "#tentang", Icon: User },
  { id: "stack", label: "Skill", href: "#stack", Icon: Code2 },
  { id: "proyek", label: "Proyek", href: "#proyek", Icon: Rocket },
  { id: "jejak", label: "Pengalaman", href: "#jejak", Icon: Briefcase },
  { id: "sertif", label: "Sertifikat", href: "#sertif", Icon: Award },
  { id: "kontak", label: "Kontak", href: "#kontak", Icon: Mail },
] as const;

export function BlueprintHud() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [lightMode, setLightMode] = useState(false);
  const sfxOn = useSyncExternalStore(subscribeSfx, isSfxEnabled, () => false);

  useEffect(() => {
    const ids = DOCK_ITEMS.map((d) => d.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleToggleTheme = () => {
    const next = !lightMode;
    setLightMode(next);
    if (typeof document !== "undefined") {
      if (next) {
        document.documentElement.dataset.theme = "light";
      } else {
        delete document.documentElement.dataset.theme;
      }
    }
    playSwitch();
  };

  const handleToggleSfx = () => {
    if (!sfxOn) {
      setSfxEnabled(true);
      playTick();
    } else {
      playTick();
      setSfxEnabled(false);
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 max-w-[96vw]"
    >
      <nav
        aria-label="Navigasi Utama"
        className="flex items-center gap-1 rounded-2xl border border-white/12 bg-[#0A1120]/85 p-1.5 shadow-[0_16px_48px_rgba(0,0,0,0.55)] backdrop-blur-xl"
      >
        {DOCK_ITEMS.map(({ id, label, href, Icon }) => {
          const isActive = activeId === id;
          return (
            <a
              key={id}
              href={href}
              title={label}
              aria-label={label}
              onPointerEnter={() => playTick()}
              onClick={() => {
                playSwitch();
                setActiveId(id);
              }}
              className={`relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl transition-colors ${
                isActive
                  ? "text-cyan-300"
                  : "text-slate-400 hover:bg-white/6 hover:text-slate-100"
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="dock-active-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  className="absolute inset-0 rounded-xl border border-cyan-400/45 bg-cyan-500/15 shadow-[0_0_18px_rgba(34,211,238,0.18)]"
                />
              ) : null}
              <Icon className="relative z-10 h-4 w-4" />
            </a>
          );
        })}

        <span
          aria-hidden="true"
          className="mx-0.5 h-5 w-px shrink-0 bg-white/12"
        />

        <button
          type="button"
          onClick={handleToggleSfx}
          aria-pressed={sfxOn}
          title={sfxOn ? "Matikan Efek Suara" : "Nyalakan Efek Suara"}
          className={`hidden sm:flex h-10 w-10 items-center justify-center rounded-xl transition-colors cursor-pointer ${
            sfxOn
              ? "border border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
              : "text-slate-400 hover:bg-white/6 hover:text-slate-100"
          }`}
        >
          {sfxOn ? (
            <Volume2 className="h-4 w-4" />
          ) : (
            <VolumeX className="h-4 w-4" />
          )}
        </button>

        <button
          type="button"
          onClick={handleToggleTheme}
          aria-pressed={lightMode}
          title="Ganti Tema Terang / Gelap"
          className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-white/6 hover:text-slate-100 cursor-pointer"
        >
          {lightMode ? (
            <Moon className="h-4 w-4 text-blue-400" />
          ) : (
            <Sun className="h-4 w-4" />
          )}
        </button>
      </nav>
    </motion.header>
  );
}
