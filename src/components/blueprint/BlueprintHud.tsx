"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { Layers, Volume2, VolumeX } from "lucide-react";
import {
  isSfxEnabled,
  playSwitch,
  playTick,
  setSfxEnabled,
  subscribeSfx,
} from "@/lib/sfx";

const NAV_ITEMS = [
  { id: "proyek", label: "Proyek", href: "#proyek" },
  { id: "stack", label: "Skill", href: "#stack" },
  { id: "jejak", label: "Pengalaman", href: "#jejak" },
  { id: "sertif", label: "Sertifikat", href: "#sertif" },
  { id: "kontak", label: "Kontak", href: "#kontak" },
] as const;

export function BlueprintHud() {
  const [blueprint, setBlueprint] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const sfxOn = useSyncExternalStore(subscribeSfx, isSfxEnabled, () => false);

  const cursorRef = useRef<HTMLSpanElement | null>(null);
  const viewportRef = useRef<HTMLSpanElement | null>(null);
  const fpsRef = useRef<HTMLSpanElement | null>(null);

  const handleToggleBlueprint = () => {
    const next = !blueprint;
    setBlueprint(next);
    if (typeof document !== "undefined") {
      if (next) {
        document.documentElement.dataset.blueprint = "true";
      } else {
        delete document.documentElement.dataset.blueprint;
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

  useEffect(() => {
    const sectionIds = ["hero", ...NAV_ITEMS.map((item) => item.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id === "hero" ? "" : id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!blueprint) return;

    let rafId = 0;
    let frames = 0;
    let lastTime = performance.now();

    const updateViewport = () => {
      if (viewportRef.current) {
        viewportRef.current.textContent = `${window.innerWidth}×${window.innerHeight}`;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (cursorRef.current) {
        const x = String(Math.round(e.clientX)).padStart(4, "0");
        const y = String(Math.round(e.clientY)).padStart(4, "0");
        cursorRef.current.textContent = `${x},${y}`;
      }
    };

    const tickFps = (now: number) => {
      frames += 1;
      const elapsed = now - lastTime;
      if (elapsed >= 500) {
        const currentFps = Math.min(120, Math.round((frames * 1000) / elapsed));
        if (fpsRef.current) {
          fpsRef.current.textContent = `${currentFps}`;
        }
        frames = 0;
        lastTime = now;
      }
      rafId = window.requestAnimationFrame(tickFps);
    };

    updateViewport();
    window.addEventListener("resize", updateViewport, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tickFps);

    return () => {
      window.removeEventListener("resize", updateViewport);
      window.removeEventListener("pointermove", handlePointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [blueprint]);

  return (
    <>
      {blueprint ? (
        <motion.aside
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          aria-label="Blueprint Telemetry HUD"
          className="fixed top-3 right-3 z-50 pointer-events-none select-none rounded border border-dashed border-[var(--blueprint)]/60 bg-[#081017] px-3 py-2 font-mono text-[10px] leading-relaxed text-[var(--blueprint)]"
        >
          <div className="border-b border-[var(--blueprint)]/25 pb-1 mb-1 uppercase tracking-[0.16em]">
            X-RAY // ACTIVE
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
            <span className="text-[#8B949E]">XY</span>
            <span ref={cursorRef} className="text-right tabular-nums">
              0000,0000
            </span>
            <span className="text-[#8B949E]">VP</span>
            <span ref={viewportRef} className="text-right tabular-nums">
              ----×----
            </span>
            <span className="text-[#8B949E]">FPS</span>
            <span ref={fpsRef} className="text-right tabular-nums">
              60
            </span>
          </div>
        </motion.aside>
      ) : null}

      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 max-w-[96vw]"
      >
        <nav
          aria-label="Navigasi Utama"
          className="flex items-center gap-1 rounded-lg border border-[#23282D] bg-[#131619]/95 p-1 backdrop-blur-md"
        >
          <div className="flex items-center overflow-x-auto no-scrollbar">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onPointerEnter={() => playTick()}
                  onClick={() => playSwitch()}
                  className={`relative rounded px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[#ECEEEB]"
                      : "text-[#8B949E] hover:text-[#ECEEEB]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="hud-active-nav"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded border border-[var(--accent)]/50 bg-[#0B0D0E]"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          <span
            aria-hidden="true"
            className="mx-1 h-4 w-px shrink-0 bg-[#23282D]"
          />

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handleToggleBlueprint}
              aria-pressed={blueprint}
              title="Blueprint Mode"
              className={`inline-flex items-center gap-1.5 rounded border px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                blueprint
                  ? "border-[var(--blueprint)] bg-[#081017] text-[var(--blueprint)]"
                  : "border-[#23282D] bg-[#0B0D0E] text-[#8B949E] hover:text-[#ECEEEB]"
              }`}
            >
              <Layers className="h-3 w-3" />
              <span className="hidden sm:inline">X-RAY</span>
            </button>

            <button
              type="button"
              onClick={handleToggleSfx}
              aria-pressed={sfxOn}
              title="Audio SFX"
              className={`inline-flex items-center gap-1.5 rounded border px-2 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                sfxOn
                  ? "border-[var(--accent)] bg-[#0B0D0E] text-[var(--accent)]"
                  : "border-[#23282D] bg-[#0B0D0E] text-[#8B949E] hover:text-[#ECEEEB]"
              }`}
            >
              {sfxOn ? (
                <Volume2 className="h-3 w-3" />
              ) : (
                <VolumeX className="h-3 w-3" />
              )}
              <span className="hidden sm:inline">SFX</span>
            </button>
          </div>
        </nav>
      </motion.header>
    </>
  );
}
