"use client";

import { useCallback, useEffect, useRef } from "react";
import Matter from "matter-js";
import { RotateCcw, GripHorizontal } from "lucide-react";
import { STACK, type StackItem } from "@/data/portfolio";
import { playPop, playSwitch, playTick } from "@/lib/sfx";

const GROUP_DOT_COLOR: Record<StackItem["group"], string> = {
  frontend: "bg-emerald-400",
  backend: "bg-sky-400",
  data: "bg-amber-400",
  mobile: "bg-violet-400",
  network: "bg-teal-300",
  tools: "bg-zinc-400",
};

interface PillMetric {
  width: number;
  height: number;
}

export function PhysicsPit() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const resetBodiesRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const engine = Matter.Engine.create();
    engine.gravity.x = 0;
    engine.gravity.y = 0.95;

    let width = container.clientWidth || 800;
    const height = container.clientHeight || 440;
    const wallThickness = 100;

    const floor = Matter.Bodies.rectangle(
      width / 2,
      height + wallThickness / 2,
      width + wallThickness * 2,
      wallThickness,
      { isStatic: true, restitution: 0.35, friction: 0.4 }
    );
    const ceiling = Matter.Bodies.rectangle(
      width / 2,
      -wallThickness * 1.5,
      width + wallThickness * 2,
      wallThickness,
      { isStatic: true, restitution: 0.3 }
    );
    const leftWall = Matter.Bodies.rectangle(
      -wallThickness / 2,
      height / 2,
      wallThickness,
      height * 3,
      { isStatic: true, restitution: 0.4 }
    );
    const rightWall = Matter.Bodies.rectangle(
      width + wallThickness / 2,
      height / 2,
      wallThickness,
      height * 3,
      { isStatic: true, restitution: 0.4 }
    );

    const metrics: PillMetric[] = STACK.map((item, idx) => {
      const el = pillRefs.current[idx];
      const w = el ? Math.max(76, el.offsetWidth) : item.label.length * 9 + 42;
      const h = el ? Math.max(36, el.offsetHeight) : 40;
      return { width: w, height: h };
    });

    const pillBodies = STACK.map((item, idx) => {
      const { width: pw, height: ph } = metrics[idx];
      const cols = Math.max(3, Math.floor((width - 60) / 130));
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const startX = Math.min(
        width - pw / 2 - 16,
        Math.max(
          pw / 2 + 16,
          60 + col * ((width - 120) / Math.max(1, cols - 1)) + (Math.random() - 0.5) * 24
        )
      );
      const startY = Math.max(36, 36 + row * 48 + Math.random() * 14);

      return Matter.Bodies.rectangle(startX, startY, pw, ph, {
        chamfer: { radius: Math.floor(ph / 2) },
        restitution: 0.46,
        friction: 0.12,
        frictionAir: 0.012,
        density: 0.0015,
        angle: (Math.random() - 0.5) * 0.28,
        label: item.id,
      });
    });

    const mouse = Matter.Mouse.create(container);
    const mouseWithWheel = mouse as Matter.Mouse & {
      mousewheel?: EventListener;
    };
    if (mouseWithWheel.mousewheel) {
      mouse.element.removeEventListener("wheel", mouseWithWheel.mousewheel);
      mouse.element.removeEventListener("mousewheel", mouseWithWheel.mousewheel);
      mouse.element.removeEventListener(
        "DOMMouseScroll",
        mouseWithWheel.mousewheel
      );
    }

    const mouseConstraint = Matter.MouseConstraint.create(engine, {
      mouse,
      constraint: {
        stiffness: 0.22,
        damping: 0.08,
        render: { visible: false },
      },
    });

    Matter.Composite.add(engine.world, [floor, ceiling, leftWall, rightWall]);
    Matter.Composite.add(engine.world, pillBodies);
    Matter.Composite.add(engine.world, mouseConstraint);

    let soundArmedAt = performance.now() + 550;

    const handleCollision = (
      event: Matter.IEventCollision<Matter.Engine>
    ) => {
      if (performance.now() < soundArmedAt) return;
      let maxSpeed = 0;
      for (let i = 0; i < event.pairs.length; i += 1) {
        const pair = event.pairs[i];
        const dvx = pair.bodyA.velocity.x - pair.bodyB.velocity.x;
        const dvy = pair.bodyA.velocity.y - pair.bodyB.velocity.y;
        const speed = Math.hypot(dvx, dvy);
        if (speed > maxSpeed) {
          maxSpeed = speed;
        }
      }
      if (maxSpeed > 2.1) {
        playPop(Math.min(1, maxSpeed / 15));
      }
    };

    Matter.Events.on(engine, "collisionStart", handleCollision);

    resetBodiesRef.current = () => {
      const currentW = container.clientWidth || width;
      soundArmedAt = performance.now() + 120;
      pillBodies.forEach((body, idx) => {
        const { width: pw } = metrics[idx];
        const rx =
          pw / 2 + 20 + Math.random() * Math.max(40, currentW - pw - 40);
        const ry = 24 + (idx % 5) * 34;
        Matter.Body.setPosition(body, { x: rx, y: ry });
        Matter.Body.setVelocity(body, {
          x: (Math.random() - 0.5) * 6,
          y: -1.5 + Math.random() * 2,
        });
        Matter.Body.setAngle(body, (Math.random() - 0.5) * 0.5);
        Matter.Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.12);
      });
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextW = entry.contentRect.width;
      if (nextW <= 0 || Math.abs(nextW - width) < 2) return;
      width = nextW;

      Matter.Body.setPosition(floor, {
        x: width / 2,
        y: height + wallThickness / 2,
      });
      Matter.Body.setPosition(ceiling, {
        x: width / 2,
        y: -wallThickness * 1.5,
      });
      Matter.Body.setPosition(rightWall, {
        x: width + wallThickness / 2,
        y: height / 2,
      });

      pillBodies.forEach((body, idx) => {
        const halfW = metrics[idx].width / 2;
        if (body.position.x > width - halfW) {
          Matter.Body.setPosition(body, {
            x: Math.max(halfW + 8, width - halfW - 8),
            y: body.position.y,
          });
        }
      });
    });

    resizeObserver.observe(container);

    let rafId = 0;
    let lastTick = performance.now();

    const step = (now: number) => {
      const delta = Math.min(24, Math.max(8, now - lastTick));
      lastTick = now;
      Matter.Engine.update(engine, delta);

      for (let i = 0; i < pillBodies.length; i += 1) {
        const el = pillRefs.current[i];
        if (!el) continue;
        const body = pillBodies[i];
        const { width: pw, height: ph } = metrics[i];
        const x = (body.position.x - pw / 2).toFixed(2);
        const y = (body.position.y - ph / 2).toFixed(2);
        const angle = body.angle.toFixed(4);
        el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}rad)`;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      Matter.Events.off(engine, "collisionStart", handleCollision);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }, []);

  const handleReset = useCallback(() => {
    playSwitch();
    resetBodiesRef.current?.();
  }, []);

  return (
    <section
      id="stack"
      data-bp-tag="SEC.02 // MATTER_PHYSICS_PIT"
      className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8"
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            02 // ARSENAL & TOOLING
          </p>
          <h2 className="mt-2 font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            24 Tech Stack Interaktif
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Tarik, lempar, dan benturkan kapsul teknologi di dalam ruang simulasi
            rigid-body 2D.
          </p>
        </div>

        <button
          type="button"
          onPointerEnter={() => playTick()}
          onClick={handleReset}
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset Gravity</span>
        </button>
      </div>

      <div
        ref={containerRef}
        data-bp-container=""
        className="relative h-[440px] w-full overflow-hidden rounded-2xl border-2 border-dashed border-[var(--border)] bg-[#0E1114] select-none touch-pan-y"
      >
        {/* Subtle Technical Background Markings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]"
        >
          <span className="font-mono text-6xl sm:text-8xl font-extrabold tracking-widest uppercase">
            RIGID // 24
          </span>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-4 flex items-center gap-2 font-mono text-[11px] text-[var(--muted)]/70"
        >
          <GripHorizontal className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>MATTER.JS ENGINE · GRAVITY 9.8m/s² · DRAG &amp; THROW</span>
        </div>

        {STACK.map((item, idx) => (
          <div
            key={item.id}
            ref={(el) => {
              pillRefs.current[idx] = el;
            }}
            className="absolute top-0 left-0 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-xs sm:text-sm font-semibold text-[var(--ink)] shadow-md will-change-transform cursor-grab active:cursor-grabbing active:border-[var(--accent)] hover:border-[var(--accent)]/60 whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${GROUP_DOT_COLOR[item.group]}`}
            />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
