// Web Audio API Synthesizer for Festive Raksha Bandhan Sound Effects

class SoundManager {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private ambientInterval: number | null = null;

  private initCtx() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted && this.ambientInterval) {
      window.clearInterval(this.ambientInterval);
      this.ambientInterval = null;
    }
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  // Play a resonant golden temple bell / chime
  public playBell(freq: number = 880, duration: number = 2.5) {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      // Harmonic shimmer
      osc.frequency.exponentialRampToValueAtTime(freq * 0.98, this.ctx.currentTime + duration);

      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Audio fallback
    }
  }

  // Play celebratory sparkle chime arpeggio
  public playSparkleCelebration() {
    if (this.isMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98]; // C5, E5, G5, C6, E6, G6
    notes.forEach((freq, index) => {
      setTimeout(() => {
        this.playBell(freq, 1.8);
      }, index * 120);
    });
  }

  // Play Diya / Tilak touch chime
  public playTilakChime() {
    if (this.isMuted) return;
    this.playBell(784, 1.2);
    setTimeout(() => this.playBell(1174.66, 1.8), 80);
  }

  // Play Rakhi knot tie sound
  public playRakhiTie() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc1.type = 'triangle';
      osc2.type = 'sine';

      osc1.frequency.setValueAtTime(440, this.ctx.currentTime);
      osc1.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.4);
      osc2.frequency.setValueAtTime(660, this.ctx.currentTime);
      osc2.frequency.exponentialRampToValueAtTime(1320, this.ctx.currentTime + 0.4);

      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.6);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);

      osc1.start();
      osc2.start();
      osc1.stop(this.ctx.currentTime + 0.6);
      osc2.stop(this.ctx.currentTime + 0.6);

      setTimeout(() => this.playSparkleCelebration(), 300);
    } catch {
      // Audio fallback
    }
  }

  // Play gift box magic unlock sound
  public playGiftUnlock() {
    if (this.isMuted) return;
    const chords = [440, 554.37, 659.25, 880, 1108.73, 1318.51, 1760];
    chords.forEach((freq, idx) => {
      setTimeout(() => {
        this.playBell(freq, 2.2);
      }, idx * 90);
    });
  }
}

export const soundManager = new SoundManager();
