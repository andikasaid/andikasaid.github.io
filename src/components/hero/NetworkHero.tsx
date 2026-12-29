"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROFILE } from "@/data/portfolio";
import { playPop, playSwitch, playTick } from "@/lib/sfx";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface GlyphCell {
  row: number;
  col: number;
  x: number;
  base: string;
  glyph: string;
  morphed: boolean;
  disp: number;
  vel: number;
}

// Resting pool built from Andika Said's identity & stack letters
const BASE_GLYPHS = "ANDIKASAIDnetPyC#SQL";

// Hover morph pool: technical / engineering & phonetic code glyphs
const MORPH_GLYPHS = [
  "λ",
  "∑",
  "∆",
  "⌘",
  "⌗",
  "≡",
  "Ø",
  "µ",
  "π",
  "∫",
  "≈",
  "◊",
  "∂",
  "⊕",
];

const MANIFESTO_LINES = [
  { text: "Membangun sistem web", italic: false, offsetVw: 13 },
  { text: "dari arsitektur basis data", italic: false, offsetVw: -9 },
  {
    text: "hingga paket data di jaringan —",
    italic: true,
    offsetVw: 16,
    fadeIn: true,
  },
  { text: "terukur, bersih, dan siap produksi.", italic: false, offsetVw: -12 },
  { text: "Lulusan Politeknik Astra,", italic: false, offsetVw: 8 },
  { text: "berbasis di Bekasi.", italic: false, offsetVw: -6 },
] as const;

export function NetworkHero() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const sublineRef = useRef<HTMLDivElement | null>(null);
  const manifestoRef = useRef<HTMLElement | null>(null);

  // 7 × 40 Undulating Sine-Wave Glyph Matrix with Pointer Wave Damping & Spring Morphing
  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    if (!canvas || !hero) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 40;
    const rows = 7;
    let fontSize = 16;
    let cells: GlyphCell[] = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let shockwave = { x: 0, y: 0, radius: -1, strength: 0 };
    let rafId = 0;

    const initMatrix = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = width < 640 ? 20 : 40;
      fontSize = Math.max(11, Math.min(23, (width / cols) * 0.52));

      const padX = width / (cols + 1);
      const nextCells: GlyphCell[] = [];
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const base =
            BASE_GLYPHS[Math.floor(Math.random() * BASE_GLYPHS.length)];
          nextCells.push({
            row: r,
            col: c,
            x: padX * (c + 1),
            base,
            glyph: base,
            morphed: false,
            disp: 0,
            vel: 0,
          });
        }
      }
      cells = nextCells;
    };

    initMatrix();

    let prevWidth = window.innerWidth;
    const handleResize = () => {
      if (window.innerWidth !== prevWidth) {
        prevWidth = window.innerWidth;
        initMatrix();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button")) return;
      const rect = canvas.getBoundingClientRect();
      shockwave = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 1,
        strength: 1,
      };
      pointer.x = shockwave.x;
      pointer.y = shockwave.y;
      pointer.active = true;
      playPop(0.4);
    };

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const fontMono =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--font-plex-mono")
          .trim() || "IBM Plex Mono";
      ctx.font = `500 ${fontSize.toFixed(1)}px ${fontMono}, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const rowSpacing = Math.min(height * 0.09, 72);
      const centerY = height * 0.5;
      const amplitude = Math.min(height * 0.055, 46);
      const calm = reducedMotion.matches;

      if (shockwave.radius > 0) {
        shockwave.radius += 14;
        shockwave.strength *= 0.94;
        if (shockwave.strength < 0.03) {
          shockwave.radius = -1;
        }
      }

      for (let i = 0; i < cells.length; i += 1) {
        const cell = cells[i];
        const rowOffset = (cell.row - (rows - 1) / 2) * rowSpacing;
        const rawWave = calm
          ? 0
          : Math.sin(cell.x * 0.006 + time * 0.00075 + cell.row * 0.7) *
            amplitude;

        const approxY = centerY + rowOffset + rawWave;
        const dist = pointer.active
          ? Math.hypot(cell.x - pointer.x, approxY - pointer.y)
          : 9999;

        // Flatten sine wave smoothly near pointer
        const waveDamp = pointer.active
          ? Math.max(0.12, Math.min(1, (dist - 60) / 340))
          : 1;
        const baseWaveY = centerY + rowOffset + rawWave * waveDamp;

        let targetDisp = 0;
        let alpha = 0.42;
        let isNear = false;

        if (dist < 200) {
          isNear = true;
          const dir = baseWaveY >= pointer.y ? 1 : -1;
          targetDisp = dir * (1 - dist / 200) * 30;
          alpha = 0.95;

          if (!calm && Math.random() < 0.07) {
            cell.glyph =
              MORPH_GLYPHS[Math.floor(Math.random() * MORPH_GLYPHS.length)];
            cell.morphed = true;
          }
        } else if (cell.morphed && Math.random() < 0.2) {
          cell.glyph = cell.base;
          cell.morphed = false;
        }

        // Radial click/tap shockwave impulse across matrix
        if (shockwave.radius > 0) {
          const sDist = Math.hypot(
            cell.x - shockwave.x,
            baseWaveY - shockwave.y
          );
          const ringDelta = Math.abs(sDist - shockwave.radius);
          if (ringDelta < 55) {
            const waveForce = (1 - ringDelta / 55) * shockwave.strength;
            targetDisp +=
              (baseWaveY >= shockwave.y ? 1 : -1) * waveForce * 34;
            alpha = Math.max(alpha, 0.42 + waveForce * 0.55);
            if (Math.random() < 0.25) {
              cell.glyph =
                MORPH_GLYPHS[Math.floor(Math.random() * MORPH_GLYPHS.length)];
              cell.morphed = true;
            }
          }
        }

        cell.vel += (targetDisp - cell.disp) * 0.085;
        cell.vel *= 0.88;
        cell.disp += cell.vel;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = cell.morphed && isNear ? "#2438e8" : "#0a0a0a";
        ctx.fillText(cell.glyph, cell.x, baseWaveY + cell.disp);
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    hero.addEventListener("pointermove", handlePointerMove, { passive: true });
    hero.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });
    hero.addEventListener("pointerdown", handlePointerDown, { passive: true });
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerleave", handlePointerLeave);
      hero.removeEventListener("pointerdown", handlePointerDown);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Hero Headline Entrance + Section 02 Manifesto Horizontal Scrub
  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) return;

      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current,
          { y: 68, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.1, ease: "power4.out", delay: 0.14 }
        );
      }

      if (sublineRef.current) {
        gsap.fromTo(
          sublineRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.35 }
        );
      }

      if (manifestoRef.current) {
        const lines = gsap.utils.toArray<HTMLElement>("[data-manifesto-line]");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: manifestoRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
          },
        });

        lines.forEach((line, idx) => {
          const offsetVw = Number(line.dataset.offsetVw || "0");
          const fade = line.dataset.fade === "true";
          tl.fromTo(
            line,
            {
              x: `${offsetVw}vw`,
              opacity: fade ? 0.12 : 1,
            },
            {
              x: "0vw",
              opacity: 1,
              ease: "power2.out",
              duration: 1,
            },
            idx * 0.18
          );
        });
      }
    },
    { scope: wrapperRef }
  );

  return (
    <div ref={wrapperRef}>
      {/* SECTION 01 — HERO (7 × 40 WAVE GLYPH MATRIX + DIFFERENCE SERIF) */}
      <section
        id="hero"
        ref={heroRef}
        className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-[#f2f0e9] select-none"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full touch-pan-y"
        />

        {/* Corner Micro-Labels */}
        <div className="micro-label pointer-events-none absolute top-20 left-6 md:left-10">
          01 — Identity Field
        </div>
        <div className="micro-label pointer-events-none absolute top-20 right-6 text-right md:right-10">
          7 × 40 Matrix
        </div>
        <div className="micro-label pointer-events-none absolute bottom-24 left-6 hidden md:block md:left-10">
          Full Stack · Backend · MikroTik
        </div>
        <a
          href={PROFILE.cvPath}
          download
          onPointerEnter={() => playTick()}
          onClick={() => playSwitch()}
          className="micro-label absolute right-6 bottom-8 md:right-10 md:bottom-24 underline-offset-4 hover:underline"
        >
          Unduh CV ↗
        </a>

        {/* Difference-Blended Playfair Display Centerpiece */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <h1
            ref={headlineRef}
            style={{
              fontSize: "clamp(54px, 12.6vw, 204px)",
              mixBlendMode: "difference",
            }}
            className="font-display font-bold leading-[0.92] tracking-tight text-[#f2f0e9]"
          >
            Andika <span className="font-normal italic">Said</span>
          </h1>

          <div
            ref={sublineRef}
            className="mt-6 flex flex-col items-center gap-4"
          >
            <p className="max-w-md font-sans text-xs sm:text-sm tracking-wide text-[#0a0a0a]/65">
              Full Stack Developer — Web Systems, Backend &amp; Jaringan
              MikroTik
            </p>
          </div>
        </div>

        {/* Bottom Center Scroll Pulse */}
        <a
          href="#proyek"
          aria-label="Scroll ke Proyek"
          onPointerEnter={() => playTick()}
          className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2.5"
        >
          <span className="micro-label">Scroll</span>
          <span aria-hidden="true" className="scroll-line" />
        </a>
      </section>

      {/* SECTION 02 — STICKY KINETIC PROFILE MANIFESTO */}
      <section
        id="profil"
        ref={manifestoRef}
        className="relative h-[185vh] bg-[#f2f0e9] border-t border-[#0a0a0a]/10"
      >
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden px-6 md:px-16 lg:px-24">
          <p className="micro-label mb-10 md:mb-14">02 — Profil</p>

          <div className="space-y-1.5 md:space-y-2">
            {MANIFESTO_LINES.map((line) => (
              <p
                key={line.text}
                data-manifesto-line=""
                data-offset-vw={line.offsetVw}
                data-fade={"fadeIn" in line && line.fadeIn ? "true" : "false"}
                style={{ fontSize: "clamp(23px, 4.4vw, 72px)" }}
                className={`font-display leading-[1.08] tracking-tight text-[#0a0a0a] sm:whitespace-nowrap will-change-transform ${
                  line.italic ? "font-normal italic text-[#2438e8]" : "font-medium"
                }`}
              >
                {line.text}
              </p>
            ))}
          </div>

          <p className="micro-label mt-10 self-end md:mt-14">
            D3 Manajemen Informatika · Politeknik Astra · MTCNA
          </p>
        </div>
      </section>
    </div>
  );
}
