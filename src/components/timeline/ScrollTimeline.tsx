"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Briefcase, GraduationCap, Users } from "lucide-react";
import { EXPERIENCE, type ExperienceItem } from "@/data/portfolio";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const TYPE_META: Record<
  ExperienceItem["type"],
  { label: string; Icon: typeof Briefcase }
> = {
  work: { label: "INDUSTRY", Icon: Briefcase },
  leadership: { label: "ORGANIZATION", Icon: Users },
  education: { label: "ACADEMIC", Icon: GraduationCap },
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
              start: "top 70%",
              end: "bottom 70%",
              scrub: 0.25,
            },
          }
        );
      }

      cards.forEach((card, index) => {
        const dot = dots[index];
        gsap.fromTo(
          card,
          { opacity: 0.2, x: 22 },
          {
            opacity: 1,
            x: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 78%",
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
      data-bp-tag="SEC.03 // SCROLL_TIMELINE"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8"
    >
      <div className="mb-14 max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          03 // EXPERIENCE &amp; EDUCATION
        </p>
        <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          Jejak Industri &amp; Akademik
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[var(--muted)]">
          Rekam jejak pengembangan perangkat lunak enterprise, kepemimpinan
          organisasi kampus, dan fondasi teknik.
        </p>
      </div>

      <div ref={trackRef} className="relative ml-2 sm:ml-4 pl-8 sm:pl-12">
        {/* Background Rail */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-0 w-[2px] bg-[var(--border)]"
        />
        {/* Animated Emerald Signal Progress Line */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-0 w-[2px] origin-top scale-y-0 bg-[var(--accent)] will-change-transform shadow-[0_0_12px_var(--accent)]"
        />

        <div className="space-y-8">
          {EXPERIENCE.map((item, idx) => {
            const { label, Icon } = TYPE_META[item.type];
            return (
              <div
                key={item.id}
                data-timeline-card=""
                data-bp-container=""
                className="relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 will-change-transform"
              >
                {/* Node Dot */}
                <span
                  data-timeline-dot=""
                  aria-hidden="true"
                  className="absolute top-7 -left-[39px] sm:-left-[55px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--border)] bg-[var(--bg)] transition-colors data-[active=true]:border-[var(--accent)] data-[active=true]:bg-[var(--accent)]"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--muted)]">
                    <Icon className="h-3 w-3 text-[var(--accent)]" />
                    <span>
                      0{idx + 1} · {label}
                    </span>
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-3xl">
                  {item.role}
                </h3>
                <p className="mt-1.5 text-sm sm:text-base text-[var(--muted)]">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
