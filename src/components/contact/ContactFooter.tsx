"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

export function ContactFooter() {
  const [copied, setCopied] = useState<"idle" | "ok" | "err">("idle");
  const mailBtnRef = useRef<HTMLAnchorElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 320, damping: 22 });
  const smoothY = useSpring(my, { stiffness: 320, damping: 22 });

  const handleCopyEmail = async () => {
    playSwitch();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied("ok");
      window.setTimeout(() => setCopied("idle"), 2200);
    } catch {
      setCopied("err");
      window.setTimeout(() => setCopied("idle"), 2200);
    }
  };

  const handleMailMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = mailBtnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - (rect.left + rect.width / 2)) * 0.22);
    my.set((e.clientY - (rect.top + rect.height / 2)) * 0.28);
  };

  const handleMailLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <footer
      id="kontak"
      data-bp-tag="KONTAK"
      className="relative border-t border-[#23282D] bg-[#0B0D0E]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 pt-24 pb-28 sm:px-8">
        <motion.div
          data-bp-container=""
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-12 border-b border-[#23282D] pb-16 lg:grid-cols-12 lg:gap-8"
        >
          {/* Left Column */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
              DISKUSI &amp; KOLABORASI
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold leading-[0.9] tracking-tight text-[#ECEEEB] sm:text-5xl">
              Kontak
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#8B949E]">
              Terbuka untuk posisi Full Stack / Backend Developer maupun
              kolaborasi pengembangan sistem web dan infrastruktur jaringan.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <motion.a
                ref={mailBtnRef}
                href={`mailto:${PROFILE.email}`}
                style={{ x: smoothX, y: smoothY }}
                onPointerEnter={() => playTick()}
                onPointerMove={handleMailMove}
                onPointerLeave={handleMailLeave}
                onClick={() => playSwitch()}
                className="group inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-3 font-mono text-xs font-semibold text-[#0B0D0E] will-change-transform"
              >
                <span>{PROFILE.email}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>

              <button
                type="button"
                onPointerEnter={() => playTick()}
                onClick={handleCopyEmail}
                className="inline-flex min-w-[98px] items-center justify-center gap-2 rounded-md border border-[#23282D] bg-[#131619] px-4 py-3 font-mono text-xs font-semibold text-[#ECEEEB] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied === "ok" ? (
                    <motion.span
                      key="ok"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex items-center gap-1.5 text-[var(--accent)]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Tersalin</span>
                    </motion.span>
                  ) : copied === "err" ? (
                    <motion.span
                      key="err"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      Gagal salin
                    </motion.span>
                  ) : (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>

          {/* Right Column: Kinetic Hairline Social Directory */}
          <div className="lg:col-span-6 lg:border-l lg:border-[#23282D] lg:pl-8">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
              KANAL EKSTERNAL
            </p>
            <div className="divide-y divide-[#23282D] border-t border-b border-[#23282D]">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerEnter={() => playTick()}
                  className="group relative flex items-center justify-between py-4 transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                  <span className="font-display text-base font-bold text-[#ECEEEB] transition-[transform,color] duration-200 group-hover:translate-x-1.5 group-hover:text-[var(--accent)]">
                    {social.label}
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-[#8B949E] transition-colors group-hover:text-[var(--accent)]">
                    <span>{social.handle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="mt-6 flex flex-col justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8B949E] sm:flex-row">
          <p>© 2026 {PROFILE.name}</p>
          <p>{PROFILE.education}</p>
        </div>
      </div>
    </footer>
  );
}
