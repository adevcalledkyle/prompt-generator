import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CountdownTimer } from './countdown-timer';

describe('CountdownTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('counts down a 5 second timer accurately and completes exactly once', () => {
    const onComplete = vi.fn();
    const timer = new CountdownTimer({ onComplete });

    timer.start(5000);
    expect(timer.getSnapshot().status).toBe('running');

    vi.advanceTimersByTime(2500);
    expect(timer.getSnapshot().remainingMs).toBeCloseTo(2500, -2);
    expect(onComplete).not.toHaveBeenCalled();

    vi.advanceTimersByTime(2500);
    expect(timer.getSnapshot().status).toBe('completed');
    expect(timer.getSnapshot().remainingMs).toBe(0);
    expect(onComplete).toHaveBeenCalledTimes(1);

    // ticking further after completion must not fire onComplete again
    vi.advanceTimersByTime(5000);
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('can be paused — remaining time holds steady while paused', () => {
    const timer = new CountdownTimer();
    timer.start(10000);
    vi.advanceTimersByTime(4000);

    timer.pause();
    const remainingAtPause = timer.getSnapshot().remainingMs;
    expect(timer.getSnapshot().status).toBe('paused');

    vi.advanceTimersByTime(3000);
    expect(timer.getSnapshot().remainingMs).toBe(remainingAtPause);
    expect(timer.getSnapshot().status).toBe('paused');
  });

  it('resumes counting down accurately from where it was paused', () => {
    const timer = new CountdownTimer();
    timer.start(10000);
    vi.advanceTimersByTime(4000); // 6000ms left
    timer.pause();
    vi.advanceTimersByTime(5000); // must not count down while paused

    timer.resume();
    expect(timer.getSnapshot().status).toBe('running');
    vi.advanceTimersByTime(1000);
    expect(timer.getSnapshot().remainingMs).toBeCloseTo(5000, -2);
  });

  it('can be restarted — jumps back to the full duration and keeps running', () => {
    const timer = new CountdownTimer();
    timer.start(10000);
    vi.advanceTimersByTime(7000);

    timer.restart();
    expect(timer.getSnapshot().status).toBe('running');
    expect(timer.getSnapshot().remainingMs).toBe(10000);

    vi.advanceTimersByTime(1000);
    expect(timer.getSnapshot().remainingMs).toBeCloseTo(9000, -2);
  });

  it('can be reset — returns to the full duration and stops, awaiting a manual start', () => {
    const onComplete = vi.fn();
    const timer = new CountdownTimer({ onComplete });
    timer.start(10000);
    vi.advanceTimersByTime(7000);

    timer.reset();
    expect(timer.getSnapshot()).toEqual({ status: 'idle', remainingMs: 10000, durationMs: 10000 });

    vi.advanceTimersByTime(20000);
    expect(timer.getSnapshot().remainingMs).toBe(10000);
    expect(onComplete).not.toHaveBeenCalled();
  });

  it('triggers the end-of-timer signal exactly when time runs out', () => {
    const onComplete = vi.fn();
    const timer = new CountdownTimer({ onComplete });
    timer.start(1000);

    vi.advanceTimersByTime(900);
    expect(onComplete).not.toHaveBeenCalled();
    expect(timer.getSnapshot().status).toBe('running');

    vi.advanceTimersByTime(200);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(timer.getSnapshot().status).toBe('completed');
  });
});
