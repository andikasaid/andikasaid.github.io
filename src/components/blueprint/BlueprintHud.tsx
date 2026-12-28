"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Layers, Volume2, VolumeX, Crosshair } from "lucide-react";
import {
  isSfxEnabled,
  playSwitch,
  playTick,
  setSfxEnabled,
  subscribeSfx,
} from "@/lib/sfx";

const NAV_ITEMS = [
  { label: "Proyek", href: "#proyek" },
  { label: "Stack", href: "#stack" },
  { label: "Jejak", href: "#jejak" },
  { label: "Sertifikat", href: "#sertif" },
  { label: "Kontak", href: "#kontak" },
] as const;

export function BlueprintHud() {
  const [blueprint, setBlueprint] = useState(false);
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
        <aside
          aria-label="Blueprint Telemetry HUD"
          className="fixed top-3 right-3 z-50 pointer-events-none select-none rounded-md border border-dashed border-[var(--blueprint)]/60 bg-[#081017]/90 px-3 py-2 font-mono text-[11px] leading-relaxed text-[var(--blueprint)] shadow-lg backdrop-blur-md"
        >
          <div className="flex items-center gap-1.5 border-b border-[var(--blueprint)]/25 pb-1 mb-1 font-bold tracking-wider">
            <Crosshair className="h-3 w-3" />
            <span>X-RAY TELEMETRY // ON</span>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-[10px]">
            <span className="text-[var(--muted)]">POS X,Y</span>
            <span ref={cursorRef} className="text-right tabular-nums">
              0000,0000
            </span>
            <span className="text-[var(--muted)]">VIEWPORT</span>
            <span ref={viewportRef} className="text-right tabular-nums">
              ----×----
            </span>
            <span className="text-[var(--muted)]">RENDER</span>
            <span className="text-right tabular-nums">
              <span ref={fpsRef}>60</span> FPS
            </span>
          </div>
        </aside>
      ) : null}

      <header className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 max-w-[96vw]">
        <nav
          aria-label="Navigasi Utama"
          className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[#131619]/85 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl"
        >
          <div className="flex items-center gap-0.5 overflow-x-auto no-scrollbar">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onPointerEnter={() => playTick()}
                className="rounded-full px-3 py-1.5 text-xs sm:text-sm font-medium text-[var(--muted)] transition-colors hover:bg-[var(--border)]/70 hover:text-[var(--ink)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </div>

          <span
            aria-hidden="true"
            className="mx-1 h-4 w-px shrink-0 bg-[var(--border)]"
          />

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handleToggleBlueprint}
              aria-pressed={blueprint}
              title="Toggle Blueprint / X-Ray Mode"
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider transition-colors cursor-pointer ${
                blueprint
                  ? "border-[var(--blueprint)] bg-[var(--blueprint)]/15 text-[var(--blueprint)]"
                  : "border-[var(--border)] bg-[var(--bg)]/60 text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">X-RAY</span>
            </button>

            <button
              type="button"
              onClick={handleToggleSfx}
              aria-pressed={sfxOn}
              title="Toggle Tactile Audio SFX"
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider transition-colors cursor-pointer ${
                sfxOn
                  ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]"
                  : "border-[var(--border)] bg-[var(--bg)]/60 text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {sfxOn ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">SFX</span>
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
