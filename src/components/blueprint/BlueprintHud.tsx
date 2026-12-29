"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { Volume2, VolumeX } from "lucide-react";
import {
  isSfxEnabled,
  playSwitch,
  playTick,
  setSfxEnabled,
  subscribeSfx,
} from "@/lib/sfx";

const NAV_ITEMS = [
  { id: "hero", label: "Profil", href: "#profil", hideMobile: true },
  { id: "proyek", label: "Proyek", href: "#proyek", hideMobile: false },
  { id: "stack", label: "Skill", href: "#stack", hideMobile: false },
  { id: "jejak", label: "Pengalaman", href: "#jejak", hideMobile: true },
  { id: "sertif", label: "Sertifikat", href: "#sertif", hideMobile: false },
  { id: "kontak", label: "Kontak", href: "#kontak", hideMobile: false },
] as const;

export function BlueprintHud() {
  const [frosted, setFrosted] = useState(false);
  const [blueprint, setBlueprint] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const sfxOn = useSyncExternalStore(subscribeSfx, isSfxEnabled, () => false);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);

  // Frosted top navbar on scroll > 80px + section scroll-spy
  useEffect(() => {
    const handleScroll = () => {
      setFrosted(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const sectionIds = ["profil", "proyek", "stack", "jejak", "sertif", "kontak"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  // Custom Cobalt Cursor (#cursor-dot, #cursor-halo & expanding .cursor-ring ripples)
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    const dot = dotRef.current;
    const halo = haloRef.current;
    if (!dot || !halo) return;

    document.body.classList.add("has-custom-cursor");

    const xDot = gsap.quickTo(dot, "x", { duration: 0.22, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.22, ease: "power3.out" });
    const xHalo = gsap.quickTo(halo, "x", {
      duration: 0.42,
      ease: "power3.out",
    });
    const yHalo = gsap.quickTo(halo, "y", {
      duration: 0.42,
      ease: "power3.out",
    });

    const spawnRing = (x: number, y: number, delaySec = 0) => {
      const ring = document.createElement("div");
      ring.className = "cursor-ring";
      document.body.appendChild(ring);
      gsap.fromTo(
        ring,
        { x, y, scale: 0.2, opacity: 0.85 },
        {
          scale: 3.4,
          opacity: 0,
          duration: 0.88,
          delay: delaySec,
          ease: "power2.out",
          onComplete: () => ring.remove(),
        }
      );
    };

    const handleMove = (e: PointerEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xHalo(e.clientX);
      yHalo(e.clientY);
    };

    const handleDown = (e: PointerEvent) => {
      spawnRing(e.clientX, e.clientY, 0);
      spawnRing(e.clientX, e.clientY, 0.09);
      spawnRing(e.clientX, e.clientY, 0.18);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, input, [data-hover]")) {
        gsap.to(halo, {
          opacity: 1,
          scale: 1,
          duration: 0.32,
          ease: "power2.out",
        });
      } else {
        gsap.to(halo, {
          opacity: 0,
          scale: 0.4,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("mouseover", handleOver);
    };
  }, []);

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

  return (
    <>
      {/* Fine-pointer custom cursor */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2438e8] mix-blend-difference [@media(pointer:fine)]:block"
      />
      <div
        ref={haloRef}
        aria-hidden="true"
        style={{ opacity: 0, transform: "translate(-50%, -50%) scale(0.4)" }}
        className="pointer-events-none fixed top-0 left-0 z-[9998] hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#2438e8] bg-[#2438e8]/15 mix-blend-difference [@media(pointer:fine)]:block"
      />

      {/* Top Fixed Editorial Navigation */}
      <header
        className={`nav-shell fixed top-0 right-0 left-0 z-50 ${
          frosted ? "nav-frosted" : ""
        }`}
      >
        <nav
          aria-label="Navigasi Utama"
          className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-6 md:px-10"
        >
          {/* Left Brand Lockup */}
          <a
            href="#hero"
            onPointerEnter={() => playTick()}
            className="flex items-baseline gap-2.5"
          >
            <span className="font-display text-lg font-bold tracking-tight text-[#0a0a0a]">
              Andika Said
            </span>
            <span className="micro-label hidden sm:inline">
              BEKASI · MMXXVI
            </span>
          </a>

          {/* Right Links + Discreet Blueprint/Audio Toggles */}
          <div className="flex items-center gap-4 md:gap-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-active={
                  activeId === item.href.replace("#", "") ? "true" : undefined
                }
                onPointerEnter={() => playTick()}
                onClick={() => playSwitch()}
                className={`nav-link ${
                  item.hideMobile ? "hidden md:inline-block" : "inline-block"
                }`}
              >
                {item.label}
              </a>
            ))}

            <div className="hidden sm:flex items-center gap-2 border-l border-[#0a0a0a]/15 pl-4">
              <button
                type="button"
                onClick={handleToggleBlueprint}
                aria-pressed={blueprint}
                title="Grid Blueprint"
                className={`font-mono text-[10px] uppercase tracking-[0.2em] px-1.5 py-0.5 border transition-colors ${
                  blueprint
                    ? "border-[#2438e8] bg-[#2438e8] text-[#f2f0e9]"
                    : "border-[#0a0a0a]/20 text-[#0a0a0a]/60 hover:border-[#0a0a0a] hover:text-[#0a0a0a]"
                }`}
              >
                GRID
              </button>

              <button
                type="button"
                onClick={handleToggleSfx}
                aria-pressed={sfxOn}
                title="Tactile Audio"
                className={`inline-flex items-center justify-center p-1 border transition-colors ${
                  sfxOn
                    ? "border-[#2438e8] text-[#2438e8]"
                    : "border-[#0a0a0a]/20 text-[#0a0a0a]/60 hover:border-[#0a0a0a] hover:text-[#0a0a0a]"
                }`}
              >
                {sfxOn ? (
                  <Volume2 className="h-3 w-3" />
                ) : (
                  <VolumeX className="h-3 w-3" />
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
