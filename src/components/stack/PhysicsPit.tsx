"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CERTS, PROJECTS, STACK, type StackItem } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

type FilterGroup = "all" | StackItem["group"];

const DOMAIN_TABS: { key: FilterGroup; label: string }[] = [
  { key: "all", label: "Semua" },
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "data", label: "Data & DB" },
  { key: "mobile", label: "Mobile" },
  { key: "network", label: "Networking" },
  { key: "tools", label: "Tools" },
];

const GROUP_META: Record<
  StackItem["group"],
  { title: string; context: string }
> = {
  frontend: {
    title: "Frontend Architecture",
    context: "Antarmuka web modern, SSR/SSG, komponen terukur & animasi 60fps.",
  },
  backend: {
    title: "Backend & Enterprise API",
    context: "Arsitektur MVC, logika bisnis, integrasi layanan & pemrosesan dokumen.",
  },
  data: {
    title: "Data, DSS & Relational DB",
    context: "Pemodelan skema relasional, analitik Pandas, DSS & visualisasi metrik.",
  },
  mobile: {
    title: "Mobile & Offline-First Apps",
    context: "Pengembangan aplikasi perangkat bergerak native & lintas platform.",
  },
  network: {
    title: "Network Infrastructure",
    context: "Routing, VLAN, firewall, NAT, manajemen bandwidth MikroTik & simulasi topologi.",
  },
  tools: {
    title: "Workflow & Design Tooling",
    context: "Kontrol versi kolaboratif, perancangan antarmuka & otomasi rilis.",
  },
};

function findRelatedRecords(skill: StackItem): {
  projects: string[];
  certs: string[];
} {
  const needle = skill.label.toLowerCase();

  const projects = PROJECTS.filter((p) => {
    const haystack = [
      p.title,
      p.summary,
      p.solution,
      ...p.tags,
    ]
      .join(" ")
      .toLowerCase();
    if (needle === "javascript" || needle === "typescript" || needle === "react" || needle === "next.js" || needle === "tailwind") {
      return haystack.includes(needle) || p.category === "web";
    }
    if (needle === "git" || needle === "figma") {
      return p.featured || p.category === "web";
    }
    return haystack.includes(needle);
  }).map((p) => p.title);

  const certs = CERTS.filter((c) => {
    const haystack = [c.title, c.desc, ...c.tags].join(" ").toLowerCase();
    if (skill.group === "network") {
      return haystack.includes(needle) || c.domain === "networking";
    }
    return haystack.includes(needle);
  })
    .slice(0, 3)
    .map((c) => c.title);

  return { projects, certs };
}

export function PhysicsPit() {
  const [activeDomain, setActiveDomain] = useState<FilterGroup>("all");
  const [selectedSkill, setSelectedSkill] = useState<StackItem>(STACK[0]);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  const visibleSkills = useMemo(
    () =>
      activeDomain === "all"
        ? STACK
        : STACK.filter((item) => item.group === activeDomain),
    [activeDomain]
  );

  const related = useMemo(
    () => findRelatedRecords(selectedSkill),
    [selectedSkill]
  );

  const handlePointerMoveGrid = (e: React.PointerEvent<HTMLDivElement>) => {
    const grid = gridRef.current;
    const spot = spotlightRef.current;
    if (!grid || !spot) return;
    const rect = grid.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spot.style.transform = `translate3d(${x - 160}px, ${y - 160}px, 0)`;
    spot.style.opacity = "1";
  };

  const handlePointerLeaveGrid = () => {
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0";
    }
  };

  return (
    <section
      id="stack"
      data-bp-tag="SKILL"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8"
    >
      {/* Editorial Section Header + Domain Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col gap-6 border-b border-[#23282D] pb-6 lg:flex-row lg:items-end lg:justify-between"
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
            KOMPETENSI TEKNIS
          </p>
          <h2 className="mt-2 font-display text-4xl font-extrabold leading-[0.9] tracking-tight text-[#ECEEEB] sm:text-5xl">
            Skill
          </h2>
        </div>

        {/* Shared-Layout Animated Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter Domain Skill"
          className="flex flex-wrap gap-1.5"
        >
          {DOMAIN_TABS.map((tab) => {
            const active = activeDomain === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onPointerEnter={() => playTick()}
                onClick={() => {
                  playSwitch();
                  setActiveDomain(tab.key);
                  const firstMatch =
                    tab.key === "all"
                      ? STACK[0]
                      : STACK.find((s) => s.group === tab.key);
                  if (firstMatch) {
                    setSelectedSkill(firstMatch);
                  }
                }}
                className={`relative rounded border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  active
                    ? "border-[var(--accent)] text-[var(--accent)]"
                    : "border-[#23282D] bg-[#0B0D0E] text-[#8B949E] hover:text-[#ECEEEB]"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="skill-domain-indicator"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded bg-[#131619]"
                  />
                ) : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Asymmetric Interactive Grid + Live Inspector */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left 8 Cols: FLIP-Animated Spotlight Skill Matrix */}
        <div
          ref={gridRef}
          data-bp-container=""
          onPointerMove={handlePointerMoveGrid}
          onPointerLeave={handlePointerLeaveGrid}
          className="relative overflow-hidden rounded-lg border border-[#23282D] bg-[#0B0D0E] p-4 sm:p-5 lg:col-span-8"
        >
          {/* GPU-Tracked Subtle Cursor Spotlight */}
          <div
            ref={spotlightRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.09)_0%,transparent_70%)] opacity-0 transition-opacity duration-300 will-change-transform"
          />

          <motion.div
            layout
            className="relative z-10 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {visibleSkills.map((item) => {
                const isSelected = selectedSkill.id === item.id;
                return (
                  <motion.button
                    layout
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{
                      opacity: { duration: 0.18 },
                      layout: { type: "spring", stiffness: 420, damping: 34 },
                    }}
                    onPointerEnter={() => {
                      playTick();
                      setSelectedSkill(item);
                    }}
                    onClick={() => {
                      playSwitch();
                      setSelectedSkill(item);
                    }}
                    className={`group relative flex flex-col justify-between rounded-md border p-3.5 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "border-[var(--accent)] bg-[#131619]"
                        : "border-[#23282D] bg-[#131619]/60 hover:border-[#8B949E]/50 hover:bg-[#131619]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B949E]">
                        {item.group}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 transition-colors ${
                          isSelected
                            ? "bg-[var(--accent)]"
                            : "bg-[#23282D] group-hover:bg-[#8B949E]"
                        }`}
                      />
                    </div>

                    <span
                      className={`mt-3 font-display text-base font-bold tracking-tight transition-colors ${
                        isSelected ? "text-[var(--accent)]" : "text-[#ECEEEB]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Right 4 Cols: Live Interactive Context & Cross-Reference Inspector */}
        <div
          data-bp-container=""
          className="flex flex-col justify-between rounded-lg border border-[#23282D] bg-[#131619] p-6 lg:col-span-4"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSkill.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="space-y-5"
            >
              <div className="border-b border-[#23282D] pb-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
                  {GROUP_META[selectedSkill.group].title}
                </p>
                <h3 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-[#ECEEEB]">
                  {selectedSkill.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#8B949E]">
                  {GROUP_META[selectedSkill.group].context}
                </p>
              </div>

              {related.projects.length > 0 ? (
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                    IMPLEMENTASI PROYEK
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {related.projects.map((title) => (
                      <li
                        key={title}
                        className="flex items-center gap-2 font-mono text-xs text-[#ECEEEB]"
                      >
                        <span className="h-1 w-1 bg-[var(--accent)]" />
                        <span>{title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {related.certs.length > 0 ? (
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                    SERTIFIKASI TERKAIT
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {related.certs.map((title) => (
                      <li
                        key={title}
                        className="flex items-center gap-2 font-mono text-xs text-[#ECEEEB]"
                      >
                        <span className="h-1 w-1 bg-[var(--accent)]" />
                        <span className="line-clamp-1">{title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 border-t border-[#23282D] pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B949E]">
            ARAHKAN KURSOR ATAU KETUK ITEM UNTUK DETAIL
          </div>
        </div>
      </div>
    </section>
  );
}
