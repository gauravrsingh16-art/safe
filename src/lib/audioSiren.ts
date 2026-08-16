/**
 * Emergency Web Audio API Siren Synthesizer
 * Generates an alternating high-intensity siren tone (880Hz / 660Hz) directly in browser memory.
 * Requires zero external audio files, ensuring 100% reliability during live SIH demonstrations.
 */

class AudioSirenService {
  private audioCtx: AudioContext | null = null;
  private oscillator: OscillatorNode | null = null;
  private gainNode: GainNode | null = null;
  private isPlaying: boolean = false;
  private sirenTimer: NodeJS.Timeout | null = null;
  private isAudioUnlocked: boolean = false;

  /**
   * Must be called during user interaction (e.g., clicking 'Enable Safety Alerts')
   * to unlock Web Audio API across all browsers (Chrome, Edge, Safari).
   */
  public async unlockAudio(): Promise<boolean> {
    try {
      if (!this.audioCtx) {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        this.audioCtx = new AudioContextClass();
      }

      if (this.audioCtx.state === 'suspended') {
        await this.audioCtx.resume();
      }

      this.isAudioUnlocked = true;
      return true;
    } catch (err) {
      console.warn('Web Audio API unlock error:', err);
      return false;
    }
  }

  public startSiren(): void {
    // Audio siren buzzing disabled per user design requirement (Visual alerts only)
    this.isPlaying = false;
    this.stopSiren();
  }

  public stopSiren(): void {
    if (this.sirenTimer) {
      clearInterval(this.sirenTimer);
      this.sirenTimer = null;
    }

    if (this.oscillator) {
      try {
        this.oscillator.stop();
        this.oscillator.disconnect();
      } catch (e) {
        // Ignore if already stopped
      }
      this.oscillator = null;
    }

    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      try {
        this.audioCtx.suspend();
      } catch (e) {
        // Ignore if state transition error
      }
    }

    this.isPlaying = false;
  }

  public playWarningBeep(): void {
    try {
      if (!this.audioCtx) {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        this.audioCtx = new AudioContextClass();
      }

      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, this.audioCtx.currentTime); // D5 warning tone

      gain.gain.setValueAtTime(0.2, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.5);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.5);
    } catch (e) {
      console.warn('Warning beep failed:', e);
    }
  }

  public getIsUnlocked(): boolean {
    return this.isAudioUnlocked;
  }
}

export const audioSiren = new AudioSirenService();
