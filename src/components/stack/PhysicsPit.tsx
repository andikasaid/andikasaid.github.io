"use client";

import { STACK, type StackItem } from "@/data/portfolio";
import { playTick } from "@/lib/sfx";

const SKILL_GROUPS: {
  key: StackItem["group"];
  code: string;
  title: string;
}[] = [
  { key: "frontend", code: "01", title: "Frontend" },
  { key: "backend", code: "02", title: "Backend" },
  { key: "data", code: "03", title: "Data & Database" },
  { key: "mobile", code: "04", title: "Mobile" },
  { key: "network", code: "05", title: "Networking" },
  { key: "tools", code: "06", title: "Tools & Workflow" },
];

export function PhysicsPit() {
  return (
    <section
      id="stack"
      data-bp-tag="SKILL"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8"
    >
      {/* Left-aligned Editorial Section Header + Hairline */}
      <div className="border-b border-[#23282D] pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
          KOMPETENSI TEKNIS
        </p>
        <h2 className="mt-2 font-display text-4xl font-extrabold leading-[0.9] tracking-tight text-[#ECEEEB] sm:text-5xl">
          Skill
        </h2>
      </div>

      {/* Architectural Hairline Specification Matrix */}
      <div
        data-bp-container=""
        className="mt-8 grid grid-cols-1 border-t border-l border-[#23282D] md:grid-cols-2 lg:grid-cols-3"
      >
        {SKILL_GROUPS.map((group) => {
          const items = STACK.filter((item) => item.group === group.key);
          return (
            <div
              key={group.key}
              className="flex flex-col justify-between border-r border-b border-[#23282D] bg-[#0B0D0E] p-6 transition-colors hover:bg-[#131619]/60"
            >
              <div className="flex items-center justify-between border-b border-[#23282D] pb-3">
                <h3 className="font-display text-lg font-bold tracking-tight text-[#ECEEEB]">
                  {group.title}
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                  {group.code}
                </span>
              </div>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {items.map((item) => (
                  <li
                    key={item.id}
                    onPointerEnter={() => playTick()}
                    className="rounded border border-[#23282D] bg-[#131619] px-2.5 py-1.5 font-mono text-xs text-[#ECEEEB] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
