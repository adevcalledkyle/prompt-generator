/** Plays the alert sound only when the alert toggle is on — kept separate from CountdownTimer so the timer core stays audio-agnostic and easy to test. */
export function maybePlayAlert(alertOn: boolean, play: () => void): void {
  if (alertOn) {
    play();
  }
}

export const ALERT_REPEAT_INTERVAL_MS = 1500;

/**
 * Plays `play` immediately and then on a repeating interval, until the
 * returned function is called — used so the completion alarm keeps sounding
 * until the user explicitly acknowledges it ("End task" / "Next"), rather
 * than firing once and going silent before anyone notices.
 */
export function startRepeatingAlert(play: () => void, intervalMs: number = ALERT_REPEAT_INTERVAL_MS): () => void {
  play();
  const intervalId = setInterval(play, intervalMs);
  return () => clearInterval(intervalId);
}

const BEEP_FREQUENCY_HZ = 880;
const BEEP_DURATION_SECONDS = 0.4;

type AudioContextConstructor = typeof AudioContext;

function resolveAudioContextConstructor(): AudioContextConstructor | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const webkitWindow = window as typeof window & { webkitAudioContext?: AudioContextConstructor };
  return window.AudioContext ?? webkitWindow.webkitAudioContext ?? null;
}

/** Synthesizes a short beep via the Web Audio API — no bundled audio asset needed. */
export function playAlertTone(): void {
  const AudioContextClass = resolveAudioContextConstructor();
  if (!AudioContextClass) {
    return;
  }

  const context = new AudioContextClass();
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = 'sine';
  oscillator.frequency.value = BEEP_FREQUENCY_HZ;
  gain.gain.setValueAtTime(0.0001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.2, context.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + BEEP_DURATION_SECONDS);

  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + BEEP_DURATION_SECONDS);
  oscillator.onended = () => {
    void context.close();
  };
}
