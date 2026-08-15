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
    if (this.isPlaying) return;

    try {
      if (!this.audioCtx) {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        this.audioCtx = new AudioContextClass();
      }

      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }

      this.oscillator = this.audioCtx.createOscillator();
      this.gainNode = this.audioCtx.createGain();

      this.oscillator.type = 'sawtooth'; // Piercing siren sound profile
      this.oscillator.frequency.setValueAtTime(880, this.audioCtx.currentTime); // High pitch (A5)

      // Set initial volume
      this.gainNode.gain.setValueAtTime(0.3, this.audioCtx.currentTime);

      this.oscillator.connect(this.gainNode);
      this.gainNode.connect(this.audioCtx.destination);

      this.oscillator.start();
      this.isPlaying = true;

      // Alternate frequencies every 250ms for two-tone emergency alarm
      let highTone = true;
      this.sirenTimer = setInterval(() => {
        if (!this.audioCtx || !this.oscillator || !this.isPlaying) return;
        const targetFreq = highTone ? 880 : 660;
        this.oscillator.frequency.setValueAtTime(targetFreq, this.audioCtx.currentTime);
        highTone = !highTone;
      }, 250);
    } catch (err) {
      console.error('Failed to start Web Audio Siren:', err);
    }
  }

  public stopSiren(): void {
    if (!this.isPlaying) return;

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
