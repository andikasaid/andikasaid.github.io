"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { EXPERIENCE, type ExperienceItem } from "@/data/portfolio";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const TYPE_LABELS: Record<ExperienceItem["type"], string> = {
  work: "INDUSTRI",
  leadership: "ORGANISASI",
  education: "PENDIDIKAN",
};

export function ScrollTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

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
        gsap.set(cards, { opacity: 1, y: 0 });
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
              scrub: 0.2,
            },
          }
        );
      }

      cards.forEach((card, index) => {
        const dot = dots[index];
        gsap.fromTo(
          card,
          { opacity: 0.25, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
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
      <div className="border-b border-[#23282D] pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
          RIWAYAT INDUSTRI &amp; PENDIDIKAN
        </p>
        <h2 className="mt-2 font-display text-4xl font-extrabold leading-[0.9] tracking-tight text-[#ECEEEB] sm:text-5xl">
          Pengalaman
        </h2>
      </div>

      <div ref={trackRef} className="relative mt-8 pl-6 sm:pl-10">
        {/* Hairline Rail */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-0 w-px bg-[#23282D]"
        />
        {/* Surgical Emerald Progress Hairline */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-0 w-px origin-top scale-y-0 bg-[var(--accent)] will-change-transform"
        />

        <div className="divide-y divide-[#23282D] border-b border-[#23282D]">
          {EXPERIENCE.map((item) => (
            <div
              key={item.id}
              data-timeline-card=""
              data-bp-container=""
              className="relative grid grid-cols-1 gap-2 py-7 sm:grid-cols-12 sm:gap-6 will-change-transform"
            >
              <span
                data-timeline-dot=""
                aria-hidden="true"
                className="absolute top-8 -left-[27.5px] sm:-left-[43.5px] h-2 w-2 border border-[#23282D] bg-[#0B0D0E] transition-colors data-[active=true]:border-[var(--accent)] data-[active=true]:bg-[var(--accent)]"
              />

              <div className="sm:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                  {item.period}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent)]">
                  {TYPE_LABELS[item.type]}
                </p>
              </div>

              <div className="sm:col-span-8">
                <h3 className="font-display text-xl font-bold tracking-tight text-[#ECEEEB] sm:text-2xl">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#8B949E]">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
