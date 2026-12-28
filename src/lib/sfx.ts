type SfxListener = (enabled: boolean) => void;

class TactileSfxEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private listeners = new Set<SfxListener>();
  private lastPopAt = 0;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public subscribe(listener: SfxListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public setEnabled(next: boolean): boolean {
    this.enabled = next;
    if (next) {
      this.ensureContext();
    }
    this.listeners.forEach((fn) => fn(this.enabled));
    return this.enabled;
  }

  public toggle(): boolean {
    return this.setEnabled(!this.enabled);
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        void this.ctx.resume().catch(() => undefined);
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  public playTick(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(1650, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.022);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.026);
    } catch {
      // Ignore autoplay/device errors cleanly
    }
  }

  public playSwitch(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;

      const oscA = ctx.createOscillator();
      const gainA = ctx.createGain();
      oscA.type = "sine";
      oscA.frequency.setValueAtTime(780, now);
      oscA.frequency.exponentialRampToValueAtTime(1320, now + 0.035);

      gainA.gain.setValueAtTime(0.0001, now);
      gainA.gain.linearRampToValueAtTime(0.075, now + 0.003);
      gainA.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

      oscA.connect(gainA);
      gainA.connect(ctx.destination);
      oscA.start(now);
      oscA.stop(now + 0.048);

      const oscB = ctx.createOscillator();
      const gainB = ctx.createGain();
      oscB.type = "triangle";
      oscB.frequency.setValueAtTime(2100, now + 0.012);
      oscB.frequency.exponentialRampToValueAtTime(980, now + 0.04);

      gainB.gain.setValueAtTime(0.0001, now + 0.012);
      gainB.gain.linearRampToValueAtTime(0.04, now + 0.015);
      gainB.gain.exponentialRampToValueAtTime(0.0001, now + 0.044);

      oscB.connect(gainB);
      gainB.connect(ctx.destination);
      oscB.start(now + 0.012);
      oscB.stop(now + 0.046);
    } catch {
      // Ignore autoplay/device errors cleanly
    }
  }

  public playPop(velocity = 0.5): void {
    if (!this.enabled) return;
    const nowMs = typeof performance !== "undefined" ? performance.now() : Date.now();
    if (nowMs - this.lastPopAt < 42) return;
    this.lastPopAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const clamped = Math.max(0.08, Math.min(1, velocity));
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      const startFreq = 220 + clamped * 340;
      const endFreq = 95 + clamped * 90;

      osc.type = "sine";
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.055);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.08 * clamped, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.064);
    } catch {
      // Ignore autoplay/device errors cleanly
    }
  }
}

export const sfx = new TactileSfxEngine();

export const playTick = (): void => sfx.playTick();
export const playSwitch = (): void => sfx.playSwitch();
export const playPop = (velocity = 0.5): void => sfx.playPop(velocity);
export const toggleSfx = (): boolean => sfx.toggle();
export const setSfxEnabled = (enabled: boolean): boolean => sfx.setEnabled(enabled);
export const isSfxEnabled = (): boolean => sfx.isEnabled();
export const subscribeSfx = (listener: SfxListener): (() => void) =>
  sfx.subscribe(listener);
