"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CERTS, PROJECTS, STACK, type StackItem } from "@/data/portfolio";
import { playSwitch, playTick } from "@/lib/sfx";

const DOMAIN_CELLS: {
  key: StackItem["group"];
  code: string;
  title: string;
  phonetic: string;
}[] = [
  { key: "frontend", code: "01", title: "Frontend", phonetic: "/ui · ssr · motion/" },
  { key: "backend", code: "02", title: "Backend", phonetic: "/mvc · api · logic/" },
  { key: "data", code: "03", title: "Data & Database", phonetic: "/sql · pandas · dss/" },
  { key: "mobile", code: "04", title: "Mobile", phonetic: "/android · sqlite/" },
  { key: "network", code: "05", title: "Networking", phonetic: "/routeros · vlan/" },
  { key: "tools", code: "06", title: "Tools", phonetic: "/git · figma/" },
];

function getCrossReferences(skill: StackItem): {
  projects: string[];
  certs: string[];
} {
  const needle = skill.label.toLowerCase();

  const projects = PROJECTS.filter((p) => {
    const text = [p.title, p.summary, p.solution, ...p.tags]
      .join(" ")
      .toLowerCase();
    if (
      needle === "typescript" ||
      needle === "next.js" ||
      needle === "react" ||
      needle === "tailwind" ||
      needle === "javascript"
    ) {
      return text.includes(needle) || p.category === "web";
    }
    return text.includes(needle);
  }).map((p) => p.title);

  const certs = CERTS.filter((c) => {
    const text = [c.title, c.desc, ...c.tags].join(" ").toLowerCase();
    if (skill.group === "network") {
      return text.includes(needle) || c.domain === "networking";
    }
    return text.includes(needle);
  })
    .slice(0, 3)
    .map((c) => c.title);

  return { projects, certs };
}

export function PhysicsPit() {
  const [query, setQuery] = useState("");
  const [activeSkill, setActiveSkill] = useState<StackItem>(STACK[0]);

  const normalizedQuery = query.trim().toLowerCase();
  const refs = useMemo(() => getCrossReferences(activeSkill), [activeSkill]);

  return (
    <section
      id="stack"
      className="relative border-t border-[#0a0a0a]/10 bg-[#f2f0e9] px-6 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header Row matching TypeLab.tsx */}
        <div className="mb-14 flex flex-col justify-between gap-4 md:mb-20 md:flex-row md:items-end">
          <div>
            <p className="micro-label mb-4">04 — Skill</p>
            <h2
              style={{ fontSize: "clamp(38px, 5.8vw, 92px)" }}
              className="font-display font-medium leading-[0.98] tracking-tight text-[#0a0a0a]"
            >
              Kompetensi <span className="font-normal italic">teknis.</span>
            </h2>
          </div>
          <p className="micro-label hidden md:block">
            Full Stack · Data · Networking
          </p>
        </div>

        {/* Editorial Underline Filter Input (TypeLab Motif) */}
        <div className="mb-12 flex flex-col gap-4 border-b border-[#0a0a0a] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex-1">
            <label htmlFor="skill-filter-input" className="micro-label block mb-2">
              Filter Instrumen / Bahasa
            </label>
            <input
              id="skill-filter-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari: Python, .NET, MikroTik, SQL..."
              maxLength={40}
              className="w-full bg-transparent font-display text-2xl sm:text-4xl text-[#0a0a0a] placeholder:text-[#0a0a0a]/25 focus:outline-none"
            />
          </div>
          {query ? (
            <button
              type="button"
              onClick={() => {
                playSwitch();
                setQuery("");
              }}
              className="micro-label self-start sm:self-end hover:underline"
            >
              Reset Filter ×
            </button>
          ) : null}
        </div>

        {/* 6-Cell 1px Hairline Specimen Grid (gap-px bg-ink/15 border-ink/15) */}
        <div
          data-bp-container=""
          className="grid grid-cols-1 gap-px border border-[#0a0a0a]/15 bg-[#0a0a0a]/15 md:grid-cols-2 xl:grid-cols-3"
        >
          {DOMAIN_CELLS.map((cell) => {
            const cellItems = STACK.filter(
              (item) =>
                item.group === cell.key &&
                (normalizedQuery === "" ||
                  item.label.toLowerCase().includes(normalizedQuery) ||
                  cell.title.toLowerCase().includes(normalizedQuery))
            );

            return (
              <div
                key={cell.key}
                className="flex min-h-[220px] flex-col justify-between bg-[#f2f0e9] p-6 md:p-8 transition-colors hover:bg-[#fbfaf6]"
              >
                <div className="flex items-baseline justify-between border-b border-[#0a0a0a]/10 pb-3">
                  <span className="micro-label">
                    {cell.code} · {cell.title}
                  </span>
                  <span className="font-mono text-[10px] text-[#0a0a0a]/40">
                    {cell.phonetic}
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {cellItems.length > 0 ? (
                    cellItems.map((item) => {
                      const isSelected = activeSkill.id === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          data-hover=""
                          onPointerEnter={() => {
                            playTick();
                            setActiveSkill(item);
                          }}
                          onClick={() => {
                            playSwitch();
                            setActiveSkill(item);
                          }}
                          className={`border px-3 py-1.5 font-display text-lg transition-colors ${
                            isSelected
                              ? "border-[#2438e8] bg-[#2438e8] text-[#f2f0e9]"
                              : "border-[#0a0a0a]/15 bg-[#fbfaf6] text-[#0a0a0a] hover:border-[#2438e8] hover:text-[#2438e8]"
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })
                  ) : (
                    <span className="font-mono text-xs text-[#0a0a0a]/35">
                      Tidak ada hasil pada kategori ini.
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Interactive Cross-Reference Strip */}
        <div className="mt-px border border-t-0 border-[#0a0a0a]/15 bg-[#fbfaf6] p-6 md:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSkill.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="flex flex-col justify-between gap-4 md:flex-row md:items-center"
            >
              <div className="flex items-baseline gap-4">
                <span className="micro-label">INSPEKSI</span>
                <span className="font-display text-2xl font-medium text-[#0a0a0a]">
                  {activeSkill.label}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-[#0a0a0a]/70">
                {refs.projects.length > 0 ? (
                  <span>
                    <strong className="text-[#2438e8] font-normal uppercase tracking-[0.14em]">
                      Proyek:{" "}
                    </strong>
                    {refs.projects.join(" · ")}
                  </span>
                ) : null}
                {refs.certs.length > 0 ? (
                  <span>
                    <strong className="text-[#2438e8] font-normal uppercase tracking-[0.14em]">
                      Sertifikat:{" "}
                    </strong>
                    {refs.certs.join(" · ")}
                  </span>
                ) : null}
                {refs.projects.length === 0 && refs.certs.length === 0 ? (
                  <span>Instrumen pengembangan harian &amp; kolaborasi tim.</span>
                ) : null}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
