"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { EXPERIENCE, type ExperienceItem } from "@/data/portfolio";
import { playTick } from "@/lib/sfx";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const BADGE_LABEL: Record<ExperienceItem["type"], string> = {
  work: "Pengalaman Industri",
  leadership: "Organisasi",
  education: "Pendidikan",
};

const EXP_DESC: Record<string, string> = {
  "exp-sri":
    "Membangun aplikasi Decision Support System (DSS) berbasis Python, Pandas, dan Streamlit secara end-to-end untuk optimasi stok dan kestabilan jadwal produksi.",
  "exp-gsb":
    "Mengembangkan backend ASP.NET MVC dan database SQL Server pada sistem GS Medical Care, mencakup fitur OCR hasil MCU, bulk import Excel, dan analitik kesehatan.",
  "exp-himma-head":
    "Memimpin perencanaan dan eksekusi program kerja Departemen PHD di Himpunan Mahasiswa Manajemen Informatika Politeknik Astra.",
  "exp-himma-staff":
    "Aktif mengelola media komunikasi, publikasi kegiatan akademik, dan koordinasi informasi mahasiswa Manajemen Informatika.",
  "exp-astratech":
    "Mendalami rekayasa perangkat lunak full-stack, sistem basis data, Decision Support System, dan administrasi jaringan komputer.",
  "exp-smk":
    "Fondasi elektronika industri, sistem kontrol terprogram, dan ketelitian rekayasa teknis di lingkungan industri MM2100.",
};

export function ScrollTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);
  const fillRef = useRef<HTMLDivElement | null>(null);
  const orbRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const cards = gsap.utils.toArray<HTMLElement>("[data-timeline-item]");

      if (reducedMotion) {
        if (fillRef.current) gsap.set(fillRef.current, { scaleY: 1 });
        return;
      }

      if (spineRef.current && fillRef.current && orbRef.current) {
        gsap.fromTo(
          fillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: spineRef.current,
              start: "top 68%",
              end: "bottom 68%",
              scrub: 0.3,
            },
          }
        );

        gsap.fromTo(
          orbRef.current,
          { top: "0%" },
          {
            top: "100%",
            ease: "none",
            scrollTrigger: {
              trigger: spineRef.current,
              start: "top 68%",
              end: "bottom 68%",
              scrub: 0.3,
            },
          }
        );
      }

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="jejak"
      ref={sectionRef}
      className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-28"
    >
      <div className="max-w-xl">
        <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--ink)] sm:text-5xl">
          Pengalaman dan jalur perjalanan
        </h2>
      </div>

      {/* Center-Spine Alternating Timeline (00:29.5 - 00:31.5) */}
      <div ref={spineRef} className="relative mt-14">
        {/* Base Vertical Spine */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-4 w-px bg-[var(--border)] md:left-1/2 md:-translate-x-1/2"
        />

        {/* Scrubbed Cyan Fill Spine */}
        <div
          ref={fillRef}
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-4 w-px origin-top scale-y-0 bg-cyan-400 md:left-1/2 md:-translate-x-1/2 will-change-transform"
        />

        {/* Traveling Glowing Cyan Orb */}
        <div
          ref={orbRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-4 z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_16px_4px_rgba(34,211,238,0.65)] md:left-1/2"
        />

        <div className="space-y-8 md:space-y-12">
          {EXPERIENCE.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div
                key={item.id}
                data-timeline-item=""
                className={`relative flex flex-col pl-11 md:pl-0 ${
                  isLeft ? "md:items-start" : "md:items-end"
                }`}
              >
                <div
                  onPointerEnter={() => playTick()}
                  className="w-full rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-lg transition-colors hover:border-cyan-400/35 md:w-[45%]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-0.5 text-[11px] font-semibold text-cyan-300">
                      {BADGE_LABEL[item.type]}
                    </span>
                    <span className="font-mono text-xs text-[var(--muted)]">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-lg font-extrabold text-[var(--ink)] sm:text-xl">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-blue-400">
                    {item.org}
                  </p>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[var(--muted)]">
                    {EXP_DESC[item.id] ?? item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
