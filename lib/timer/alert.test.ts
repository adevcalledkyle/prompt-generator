import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { maybePlayAlert, startRepeatingAlert } from './alert';

describe('maybePlayAlert', () => {
  it('plays the alert sound when the alert toggle is on', () => {
    const play = vi.fn();
    maybePlayAlert(true, play);
    expect(play).toHaveBeenCalledTimes(1);
  });

  it('does not play the alert sound when the alert toggle is off', () => {
    const play = vi.fn();
    maybePlayAlert(false, play);
    expect(play).not.toHaveBeenCalled();
  });
});

describe('startRepeatingAlert', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('plays immediately and then again on every interval', () => {
    const play = vi.fn();
    startRepeatingAlert(play, 1000);
    expect(play).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(1000);
    expect(play).toHaveBeenCalledTimes(2);

    vi.advanceTimersByTime(2000);
    expect(play).toHaveBeenCalledTimes(4);
  });

  it('stops playing once the returned stop function is called', () => {
    const play = vi.fn();
    const stop = startRepeatingAlert(play, 1000);
    vi.advanceTimersByTime(1000);
    expect(play).toHaveBeenCalledTimes(2);

    stop();
    vi.advanceTimersByTime(5000);
    expect(play).toHaveBeenCalledTimes(2);
  });
});
