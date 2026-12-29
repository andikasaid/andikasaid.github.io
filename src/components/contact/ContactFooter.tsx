"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROFILE } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const TARGET_HEADLINE = "Mari bangun sistem berikutnya.";
const SCRAMBLE_POOL = "əʃθðŋæʒɔɪʊʌɛɜɹANDIKASAID";

export function ContactFooter() {
  const footerRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const [copied, setCopied] = useState(false);

  // Scroll-triggered character-by-character glyph scramble decode (matching Footer.tsx)
  useGSAP(
    () => {
      const el = headlineRef.current;
      if (!el) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reducedMotion) return;

      ScrollTrigger.create({
        trigger: el,
        start: "top 82%",
        once: true,
        onEnter: () => {
          const durationMs = 1450;
          const startTime = performance.now();

          const step = (now: number) => {
            const progress = Math.min(1, (now - startTime) / durationMs);
            const settledCount = Math.floor(progress * TARGET_HEADLINE.length);

            let out = "";
            for (let i = 0; i < TARGET_HEADLINE.length; i += 1) {
              const ch = TARGET_HEADLINE[i];
              if (ch === " " || i < settledCount) {
                out += ch;
              } else {
                out +=
                  SCRAMBLE_POOL[
                    Math.floor(Math.random() * SCRAMBLE_POOL.length)
                  ];
              }
            }
            el.textContent = out;

            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              el.textContent = TARGET_HEADLINE;
            }
          };

          window.requestAnimationFrame(step);
        },
      });
    },
    { scope: footerRef }
  );

  const handleCopyEmail = async () => {
    playSwitch();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="kontak"
      ref={footerRef}
      className="relative flex min-h-screen flex-col border-t border-[#0a0a0a]/10 bg-[#f2f0e9]"
    >
      {/* Centered Editorial Call-to-Action Block */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
        <p className="micro-label mb-8">07 — Kontak</p>

        <h2
          ref={headlineRef}
          style={{ fontSize: "clamp(38px, 6.8vw, 106px)" }}
          className="max-w-5xl font-display font-medium leading-[1.05] tracking-tight text-[#0a0a0a]"
        >
          {TARGET_HEADLINE}
        </h2>

        <p className="mt-8 max-w-md font-sans text-sm leading-relaxed text-[#0a0a0a]/60 md:text-base">
          Terbuka untuk peluang Full Stack Developer, Backend Engineer, maupun
          kolaborasi pengembangan sistem web dan jaringan.
        </p>

        {/* Upward-Wipe .btn-outline CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${PROFILE.email}`}
            onPointerEnter={() => playTick()}
            onClick={() => playSwitch()}
            className="btn-outline"
          >
            <span>{PROFILE.email}</span>
          </a>

          <button
            type="button"
            onPointerEnter={() => playTick()}
            onClick={handleCopyEmail}
            className="btn-outline cursor-pointer"
          >
            <span>{copied ? "Email Tersalin ✓" : "Salin Email"}</span>
          </button>

          <a
            href={PROFILE.cvPath}
            download
            onPointerEnter={() => playTick()}
            onClick={() => playSwitch()}
            className="btn-outline"
          >
            <span>Unduh CV</span>
          </a>
        </div>

        {/* Minimal Horizontal Social Links */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-7">
          {PROFILE.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              onPointerEnter={() => playTick()}
              className="nav-link"
            >
              {social.label} ↗
            </a>
          ))}
        </div>
      </div>

      {/* Bottom Colophon Bar */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-2 px-6 pb-8 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0a0a0a]/45 sm:flex-row md:px-10">
        <span>© MMXXVI Andika Said</span>
        <span className="hidden md:inline">{PROFILE.education}</span>
        <span>Bekasi — Indonesia</span>
      </div>
    </footer>
  );
}
