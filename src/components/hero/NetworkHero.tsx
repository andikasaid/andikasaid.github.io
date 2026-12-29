"use client";

import { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { playPop, playSwitch, playTick } from "@/lib/sfx";

interface NetNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  pulse: number;
}

interface DataPacket {
  from: NetNode;
  to: NetNode;
  t: number;
  hopsLeft: number;
}

const HERO_SPECS = [
  { label: "FOKUS", value: "Web Systems, Backend & Networking" },
  { label: "PENDIDIKAN", value: "D3 Manajemen Informatika · Politeknik Astra" },
  { label: "SERTIFIKASI", value: "MikroTik Certified (MTCNA)" },
  { label: "DOMISILI", value: "Bekasi, Indonesia" },
] as const;

export function NetworkHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dispatchPacketRef = useRef<((x: number, y: number) => void) | null>(
    null
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: NetNode[] = [];
    let packets: DataPacket[] = [];
    const pointer = { x: -9999, y: -9999 };
    let rafId = 0;

    const initNodes = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 22 : 46;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        pulse: 0,
      }));
      packets = [];
    };

    const findNeighbors = (source: NetNode): NetNode[] =>
      nodes.filter(
        (candidate) =>
          candidate !== source &&
          Math.hypot(candidate.x - source.x, candidate.y - source.y) < 170
      );

    dispatchPacketRef.current = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const localX = clientX - rect.left;
      const localY = clientY - rect.top;
      if (nodes.length === 0) return;

      let nearest = nodes[0];
      let minDist = Infinity;
      for (let i = 0; i < nodes.length; i += 1) {
        const d = Math.hypot(nodes[i].x - localX, nodes[i].y - localY);
        if (d < minDist) {
          minDist = d;
          nearest = nodes[i];
        }
      }

      nearest.pulse = 1;
      const neighbors = findNeighbors(nearest);
      const targets =
        neighbors.length > 0
          ? neighbors
          : nodes
              .filter((n) => n !== nearest)
              .sort(
                (a, b) =>
                  Math.hypot(a.x - nearest.x, a.y - nearest.y) -
                  Math.hypot(b.x - nearest.x, b.y - nearest.y)
              )
              .slice(0, 2);

      for (let i = 0; i < targets.length; i += 1) {
        if (packets.length < 48) {
          packets.push({
            from: nearest,
            to: targets[i],
            t: 0,
            hopsLeft: 3,
          });
        }
      }
      playPop(0.45);
    };

    initNodes();

    let prevWidth = window.innerWidth;
    const handleResize = () => {
      if (window.innerWidth !== prevWidth) {
        prevWidth = window.innerWidth;
        initNodes();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const isBlueprint =
        document.documentElement.dataset.blueprint === "true";
      const signalColor = isBlueprint ? "#38BDF8" : "#10B981";
      const signalLine = isBlueprint
        ? "rgba(56, 189, 248, 0.2)"
        : "rgba(16, 185, 129, 0.18)";
      const linkBase = isBlueprint
        ? "rgba(56, 189, 248, 0.09)"
        : "rgba(35, 40, 45, 0.7)";
      const calm = reducedMotionQuery.matches;

      ctx.lineWidth = 1;

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (!calm) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }
        n.pulse = n.pulse > 0.01 ? n.pulse * 0.92 : 0;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const o = nodes[j];
          if (Math.hypot(o.x - n.x, o.y - n.y) < 130) {
            ctx.strokeStyle = linkBase;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(o.x, o.y);
            ctx.stroke();
          }
        }

        if (Math.hypot(pointer.x - n.x, pointer.y - n.y) < 150) {
          ctx.strokeStyle = signalLine;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        ctx.fillStyle = n.pulse > 0.15 ? signalColor : "#23282D";
        ctx.fillRect(n.x - 1.5, n.y - 1.5, 3, 3);
      }

      const nextPackets: DataPacket[] = [];
      for (let i = 0; i < packets.length; i += 1) {
        const pkt = packets[i];
        pkt.t += 0.035;

        const px = pkt.from.x + (pkt.to.x - pkt.from.x) * pkt.t;
        const py = pkt.from.y + (pkt.to.y - pkt.from.y) * pkt.t;

        ctx.strokeStyle = signalLine;
        ctx.beginPath();
        ctx.moveTo(pkt.from.x, pkt.from.y);
        ctx.lineTo(px, py);
        ctx.stroke();

        ctx.fillStyle = signalColor;
        ctx.fillRect(px - 2, py - 2, 4, 4);

        if (pkt.t < 1) {
          nextPackets.push(pkt);
        } else {
          pkt.to.pulse = 1;
          if (pkt.hopsLeft > 0 && nextPackets.length < 48) {
            const candidates = findNeighbors(pkt.to).filter(
              (c) => c !== pkt.from
            );
            if (candidates.length > 0) {
              const chosen =
                candidates[Math.floor(Math.random() * candidates.length)];
              nextPackets.push({
                from: pkt.to,
                to: chosen,
                t: 0,
                hopsLeft: pkt.hopsLeft - 1,
              });
            }
          }
        }
      }
      packets = nextPackets;

      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    section.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    section.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleHeroPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;
    dispatchPacketRef.current?.(e.clientX, e.clientY);
  };

  const marqueeBlock = PROFILE.marquee.map((item, index) => (
    <span
      key={`${item}-${index}`}
      className="inline-flex items-center gap-6 px-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]"
    >
      <span className="text-[#ECEEEB]">{item}</span>
      <span className="text-[#23282D]">/</span>
    </span>
  ));

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-bp-tag="HERO"
      onPointerDown={handleHeroPointerDown}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden border-b border-[#23282D] bg-[#0B0D0E]"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full touch-pan-y"
      />

      {/* Top Editorial Hairline Bar */}
      <div className="relative z-10 w-full border-b border-[#23282D] bg-[#0B0D0E]/90">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ECEEEB]">
            ANDIKA SAID
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
            FULL STACK DEVELOPER
          </span>
        </div>
      </div>

      {/* Main Asymmetric Editorial Grid */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-5 py-14 sm:px-8 lg:py-20 pointer-events-none">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-8">
          {/* Left Column: Monumental Display Typography */}
          <div className="lg:col-span-8">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
              PORTOFOLIO REKAYASA PERANGKAT LUNAK &amp; JARINGAN
            </p>

            <h1 className="font-display text-[clamp(3.5rem,11vw,8.25rem)] font-extrabold uppercase leading-[0.9] tracking-tight text-[#ECEEEB]">
              ANDIKA
              <br />
              SAID<span className="text-[var(--accent)]">.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#8B949E]">
              Membangun aplikasi web full-stack, sistem backend enterprise,
              Decision Support System, dan konfigurasi infrastruktur jaringan
              MikroTik.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 pointer-events-auto">
              <a
                href="#proyek"
                onPointerEnter={() => playTick()}
                onClick={() => playSwitch()}
                className="inline-flex items-center gap-2.5 rounded-md bg-[var(--accent)] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0D0E] transition-opacity hover:opacity-90"
              >
                <span>Lihat Proyek</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.cvPath}
                download
                onPointerEnter={() => playTick()}
                onClick={() => playSwitch()}
                className="inline-flex items-center gap-2.5 rounded-md border border-[#23282D] bg-[#131619] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#ECEEEB] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>Unduh CV</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Technical Specification Block */}
          <div className="border-t border-[#23282D] pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <dl className="divide-y divide-[#23282D]">
              {HERO_SPECS.map((spec) => (
                <div key={spec.label} className="py-3.5 first:pt-0 last:pb-0">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B949E]">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-[#ECEEEB]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Stack Strip */}
      <div
        aria-hidden="true"
        className="relative z-10 w-full overflow-hidden border-t border-[#23282D] bg-[#131619] py-3"
      >
        <div className="animate-marquee">
          <div className="flex shrink-0 items-center">
            {marqueeBlock}
            {marqueeBlock}
            {marqueeBlock}
          </div>
          <div className="flex shrink-0 items-center">
            {marqueeBlock}
            {marqueeBlock}
            {marqueeBlock}
          </div>
        </div>
      </div>
    </section>
  );
}
