"use client";

import { useEffect, useRef } from "react";
import { ArrowDownRight, Download, Radio } from "lucide-react";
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

const TITLE_LINES = [
  {
    word: "ANDIKA",
    chars: [
      { char: "A", idx: 0 },
      { char: "N", idx: 1 },
      { char: "D", idx: 2 },
      { char: "I", idx: 3 },
      { char: "K", idx: 4 },
      { char: "A", idx: 5 },
    ],
  },
  {
    word: "SAID",
    chars: [
      { char: "S", idx: 6 },
      { char: "A", idx: 7 },
      { char: "I", idx: 8 },
      { char: "D", idx: 9 },
    ],
  },
] as const;

export function NetworkHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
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

      const count = width < 640 ? 30 : 64;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        pulse: 0,
      }));
      packets = [];
    };

    const findNeighbors = (source: NetNode): NetNode[] =>
      nodes.filter(
        (candidate) =>
          candidate !== source &&
          Math.hypot(candidate.x - source.x, candidate.y - source.y) < 175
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
              .slice(0, 3);

      for (let i = 0; i < targets.length; i += 1) {
        if (packets.length < 72) {
          packets.push({
            from: nearest,
            to: targets[i],
            t: 0,
            hopsLeft: 4,
          });
        }
      }
      playPop(0.5);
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

      if (reducedMotionQuery.matches) return;

      for (let i = 0; i < letterRefs.current.length; i += 1) {
        const el = letterRefs.current[i];
        if (!el) continue;
        const box = el.getBoundingClientRect();
        const cx = box.left + box.width / 2;
        const cy = box.top + box.height / 2;
        const dx = cx - e.clientX;
        const dy = cy - e.clientY;
        const dist = Math.hypot(dx, dy);
        const radius = 170;

        if (dist < radius) {
          const force = 1 - dist / radius;
          const tx = (dx * force * 0.28).toFixed(2);
          const ty = (dy * force * 0.28).toFixed(2);
          const rot = (dx * force * 0.08).toFixed(2);
          el.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg)`;
          el.style.color = "var(--accent)";
        } else if (el.style.transform !== "") {
          el.style.transform = "";
          el.style.color = "";
        }
      }
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
      for (let i = 0; i < letterRefs.current.length; i += 1) {
        const el = letterRefs.current[i];
        if (!el) continue;
        el.style.transform = "";
        el.style.color = "";
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const isBlueprint =
        document.documentElement.dataset.blueprint === "true";
      const signalColor = isBlueprint ? "#38BDF8" : "#10B981";
      const signalSoft = isBlueprint
        ? "rgba(56, 189, 248, 0.22)"
        : "rgba(16, 185, 129, 0.22)";
      const linkBase = isBlueprint
        ? "rgba(56, 189, 248, 0.13)"
        : "rgba(139, 148, 158, 0.14)";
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
        if (n.pulse > 0.01) {
          n.pulse *= 0.92;
        } else {
          n.pulse = 0;
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const o = nodes[j];
          const dist = Math.hypot(o.x - n.x, o.y - n.y);
          if (dist < 135) {
            ctx.strokeStyle = linkBase;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(o.x, o.y);
            ctx.stroke();
          }
        }

        const pDist = Math.hypot(pointer.x - n.x, pointer.y - n.y);
        if (pDist < 165) {
          ctx.strokeStyle = signalSoft;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        if (n.pulse > 0) {
          ctx.strokeStyle = signalColor;
          ctx.globalAlpha = n.pulse * 0.65;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 4 + (1 - n.pulse) * 16, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }

        ctx.fillStyle = n.pulse > 0.15 ? signalColor : "#262D35";
        ctx.beginPath();
        ctx.arc(n.x, n.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      const nextPackets: DataPacket[] = [];
      for (let i = 0; i < packets.length; i += 1) {
        const pkt = packets[i];
        pkt.t += 0.036;

        const px = pkt.from.x + (pkt.to.x - pkt.from.x) * pkt.t;
        const py = pkt.from.y + (pkt.to.y - pkt.from.y) * pkt.t;

        ctx.strokeStyle = signalSoft;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(pkt.from.x, pkt.from.y);
        ctx.lineTo(px, py);
        ctx.stroke();

        ctx.fillStyle = signalColor;
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();

        if (pkt.t < 1) {
          nextPackets.push(pkt);
        } else {
          pkt.to.pulse = 1;
          if (pkt.hopsLeft > 0 && nextPackets.length < 64) {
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
      className="inline-flex items-center gap-5 px-3 font-mono text-sm sm:text-base font-medium tracking-wider uppercase text-[var(--ink)]"
    >
      <span>{item}</span>
      <span className="text-[var(--accent)]">✦</span>
    </span>
  ));

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-bp-tag="SEC.00 // NETWORK_HERO"
      onPointerDown={handleHeroPointerDown}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden border-b border-[var(--border)] select-none"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full touch-pan-y cursor-crosshair"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_15%,rgba(11,13,14,0.72)_85%)]"
      />

      {/* Top technical header bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 pt-6 sm:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/85 px-3 py-1 font-mono text-[11px] tracking-widest text-[var(--muted)] backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
          <span>SYS.NODE // BEKASI, ID</span>
        </div>
        <div className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] tracking-wider text-[var(--muted)]">
          <Radio className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>PACKET SIMULATOR READY — CLICK ANYWHERE</span>
        </div>
      </div>

      {/* Center Kinetic Editorial Title */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-5 py-12 text-center pointer-events-none">
        <h1
          aria-label="Andika Said"
          className="font-display text-[clamp(3.75rem,15vw,11.5rem)] font-extrabold leading-[0.86] tracking-tight text-[var(--ink)]"
        >
          {TITLE_LINES.map((line, lineIdx) => (
            <span key={line.word} className="block">
              {line.chars.map(({ char, idx }) => (
                <span
                  key={`${line.word}-${idx}`}
                  ref={(el) => {
                    letterRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className="inline-block will-change-transform transition-[transform,color] duration-200 ease-out"
                >
                  {char}
                </span>
              ))}
              {lineIdx === 0 ? <span className="sr-only"> </span> : null}
            </span>
          ))}
        </h1>

        <p className="mt-6 max-w-2xl text-base sm:text-lg md:text-xl font-medium text-[var(--ink)]/90">
          {PROFILE.subtitle}
        </p>
        <p className="mt-2 font-mono text-xs text-[var(--muted)]">
          [Sentuh atau klik kanvas untuk mengirim paket data jaringan]
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 pointer-events-auto">
          <a
            href="#proyek"
            onPointerEnter={() => playTick()}
            onClick={() => playSwitch()}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#06110D] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Lihat Proyek</span>
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.cvPath}
            download
            onPointerEnter={() => playTick()}
            onClick={() => playSwitch()}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/90 px-6 py-3 text-sm font-semibold text-[var(--ink)] backdrop-blur-md transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Download className="h-4 w-4" />
            <span>Unduh CV</span>
          </a>
        </div>
      </div>

      {/* Infinite Kinetic Marquee Strip */}
      <div
        aria-hidden="true"
        className="relative z-10 w-full overflow-hidden border-t border-[var(--border)] bg-[var(--surface)]/90 py-3.5 backdrop-blur-md"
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
