export type TimerStatus = 'idle' | 'running' | 'paused' | 'completed';

export interface TimerSnapshot {
  readonly status: TimerStatus;
  readonly remainingMs: number;
  readonly durationMs: number;
}

export interface CountdownTimerOptions {
  readonly onTick?: (snapshot: TimerSnapshot) => void;
  readonly onComplete?: () => void;
}

const TICK_INTERVAL_MS = 100;

/**
 * Tracks an absolute end timestamp rather than decrementing a counter each
 * tick, so pausing/resuming and any tick scheduling drift never throw off
 * the displayed remaining time relative to real elapsed time.
 */
export class CountdownTimer {
  private status: TimerStatus = 'idle';
  private durationMs = 0;
  private remainingMs = 0;
  private endAt: number | null = null;
  private intervalId: ReturnType<typeof setInterval> | null = null;

  constructor(private readonly options: CountdownTimerOptions = {}) {}

  getSnapshot(): TimerSnapshot {
    return { status: this.status, remainingMs: this.remainingMs, durationMs: this.durationMs };
  }

  start(durationMs: number): void {
    this.stopTicking();
    this.durationMs = durationMs;
    this.remainingMs = durationMs;
    this.endAt = Date.now() + durationMs;
    this.status = 'running';
    this.startTicking();
    this.emitTick();
  }

  pause(): void {
    if (this.status !== 'running') {
      return;
    }
    this.remainingMs = this.computeRemaining();
    this.stopTicking();
    this.endAt = null;
    this.status = 'paused';
    this.emitTick();
  }

  resume(): void {
    if (this.status !== 'paused') {
      return;
    }
    this.endAt = Date.now() + this.remainingMs;
    this.status = 'running';
    this.startTicking();
    this.emitTick();
  }

  reset(): void {
    this.stopTicking();
    this.remainingMs = this.durationMs;
    this.endAt = null;
    this.status = 'idle';
    this.emitTick();
  }

  restart(durationMs: number = this.durationMs): void {
    this.start(durationMs);
  }

  destroy(): void {
    this.stopTicking();
  }

  private computeRemaining(): number {
    if (this.endAt === null) {
      return this.remainingMs;
    }
    return Math.max(0, this.endAt - Date.now());
  }

  private startTicking(): void {
    this.intervalId = setInterval(() => this.tick(), TICK_INTERVAL_MS);
  }

  private stopTicking(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private tick(): void {
    this.remainingMs = this.computeRemaining();
    if (this.remainingMs <= 0) {
      this.stopTicking();
      this.status = 'completed';
      this.emitTick();
      this.options.onComplete?.();
      return;
    }
    this.emitTick();
  }

  private emitTick(): void {
    this.options.onTick?.(this.getSnapshot());
  }
}
