"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { EXPERIENCE, type ExperienceItem } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const TYPE_LABELS: Record<ExperienceItem["type"], string> = {
  work: "INDUSTRI",
  leadership: "ORGANISASI",
  education: "PENDIDIKAN",
};

const EXP_HIGHLIGHTS: Record<string, string[]> = {
  "exp-sri": [
    "Merancang dan membangun Decision Support System (DSS) optimasi stok end-to-end dengan Python, Pandas, dan Streamlit.",
    "Menjaga stabilitas perencanaan ketersediaan material terhadap jadwal ritme produksi.",
  ],
  "exp-gsb": [
    "Mengembangkan backend ASP.NET MVC (C#) dan skema SQL Server untuk aplikasi GS Medical Care.",
    "Mengintegrasikan ekstraksi dokumen hasil MCU berbasis OCR serta validasi bulk-import Excel.",
  ],
  "exp-himma-head": [
    "Memimpin program kerja Departemen PHD di Himpunan Mahasiswa Manajemen Informatika Politeknik Astra.",
    "Mengelola koordinasi tim, publikasi informasi, serta otomasi komunikasi kegiatan organisasi.",
  ],
  "exp-himma-staff": [
    "Menjalankan operasional media, dokumentasi, dan penyebaran informasi akademik mahasiswa.",
  ],
  "exp-astratech": [
    "Fokus studi pada rekayasa perangkat lunak full-stack, basis data relasional, sistem pendukung keputusan, dan jaringan komputer.",
  ],
  "exp-smk": [
    "Fondasi sistem kontrol industri, instrumentasi perangkat keras, dan logika pemrograman teknik.",
  ],
};

export function ScrollTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(
    EXPERIENCE[0]?.id ?? null
  );

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const cards = gsap.utils.toArray<HTMLElement>("[data-timeline-card]");
      const dots = gsap.utils.toArray<HTMLElement>("[data-timeline-dot]");

      if (reducedMotion) {
        if (progressRef.current) {
          gsap.set(progressRef.current, { scaleY: 1 });
        }
        gsap.set(cards, { opacity: 1, x: 0 });
        return;
      }

      if (progressRef.current && trackRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 72%",
              end: "bottom 72%",
              scrub: 0.25,
            },
          }
        );
      }

      cards.forEach((card, index) => {
        const dot = dots[index];
        gsap.fromTo(
          card,
          { opacity: 0.2, x: 18 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 82%",
              toggleActions: "play none none reverse",
              onEnter: () => dot?.setAttribute("data-active", "true"),
              onLeaveBack: () => dot?.removeAttribute("data-active"),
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
      data-bp-tag="PENGALAMAN"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="border-b border-[#23282D] pb-6"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
          RIWAYAT INDUSTRI &amp; PENDIDIKAN
        </p>
        <h2 className="mt-2 font-display text-4xl font-extrabold leading-[0.9] tracking-tight text-[#ECEEEB] sm:text-5xl">
          Pengalaman
        </h2>
      </motion.div>

      <div ref={trackRef} className="relative mt-8 pl-6 sm:pl-10">
        {/* Hairline Base Rail */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-0 w-px bg-[#23282D]"
        />
        {/* Scrubbed Emerald Progress Hairline */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-0 w-px origin-top scale-y-0 bg-[var(--accent)] will-change-transform"
        />

        <div className="divide-y divide-[#23282D] border-b border-[#23282D]">
          {EXPERIENCE.map((item) => {
            const isOpen = expandedId === item.id;
            const highlights = EXP_HIGHLIGHTS[item.id] ?? [];

            return (
              <div
                key={item.id}
                data-timeline-card=""
                data-bp-container=""
                className="relative will-change-transform"
              >
                <span
                  data-timeline-dot=""
                  aria-hidden="true"
                  className="absolute top-8 -left-[27.5px] sm:-left-[43.5px] h-2 w-2 border border-[#23282D] bg-[#0B0D0E] transition-colors data-[active=true]:border-[var(--accent)] data-[active=true]:bg-[var(--accent)]"
                />

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onPointerEnter={() => playTick()}
                  onClick={() => {
                    playSwitch();
                    setExpandedId((prev) =>
                      prev === item.id ? null : item.id
                    );
                  }}
                  className="group grid w-full grid-cols-1 gap-2 py-7 text-left transition-colors hover:bg-[#131619]/70 sm:grid-cols-12 sm:gap-6 sm:px-4 cursor-pointer"
                >
                  <div className="sm:col-span-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                      {item.period}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
                      {TYPE_LABELS[item.type]}
                    </p>
                  </div>

                  <div className="sm:col-span-7">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#ECEEEB] transition-colors group-hover:text-[var(--accent)] sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#8B949E]">
                      {item.detail}
                    </p>

                    <AnimatePresence initial={false}>
                      {isOpen && highlights.length > 0 ? (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 space-y-2 border-t border-[#23282D] pt-3">
                            {highlights.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#ECEEEB]/85"
                              >
                                <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--accent)]" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </div>
                        </motion.ul>
                      ) : null}
                    </AnimatePresence>
                  </div>

                  <div className="hidden sm:col-span-1 sm:flex sm:justify-end sm:pt-1">
                    <ChevronDown
                      className={`h-4 w-4 text-[#8B949E] transition-transform duration-200 group-hover:text-[var(--accent)] ${
                        isOpen ? "rotate-180 text-[var(--accent)]" : ""
                      }`}
                    />
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
