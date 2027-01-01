// Procedural Web Audio synthesizer inspired by orchestrated.nl
// Zero external audio files; muted by default until user enables sound.

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private oscA: OscillatorNode | null = null;
  private oscB: OscillatorNode | null = null;
  private oscSub: OscillatorNode | null = null;
  private lfo: OscillatorNode | null = null;
  private enabled = false;
  private initialized = false;

  private ensureContext(): boolean {
    if (typeof window === 'undefined') return false;
    if (this.initialized && this.ctx) return true;

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.value = 260;
      this.filter.Q.value = 1.6;

      this.filter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      // Warm harmonic chord drone (D2, A2, E3 - airy cinematic fifth/ninth)
      this.oscSub = this.ctx.createOscillator();
      this.oscSub.type = 'sine';
      this.oscSub.frequency.value = 73.42; // D2

      this.oscA = this.ctx.createOscillator();
      this.oscA.type = 'triangle';
      this.oscA.frequency.value = 110.0; // A2

      this.oscB = this.ctx.createOscillator();
      this.oscB.type = 'sine';
      this.oscB.frequency.value = 164.81; // E3
      this.oscB.detune.value = 4;

      const subGain = this.ctx.createGain();
      subGain.gain.value = 0.35;
      const aGain = this.ctx.createGain();
      aGain.gain.value = 0.14;
      const bGain = this.ctx.createGain();
      bGain.gain.value = 0.1;

      this.oscSub.connect(subGain);
      subGain.connect(this.filter);

      this.oscA.connect(aGain);
      aGain.connect(this.filter);

      this.oscB.connect(bGain);
      bGain.connect(this.filter);

      // Gentle breathing LFO modulating filter cutoff
      this.lfo = this.ctx.createOscillator();
      this.lfo.type = 'sine';
      this.lfo.frequency.value = 0.12;
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.value = 55;
      this.lfo.connect(lfoGain);
      lfoGain.connect(this.filter.frequency);

      this.oscSub.start();
      this.oscA.start();
      this.oscB.start();
      this.lfo.start();

      this.initialized = true;
      return true;
    } catch {
      return false;
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    if (!this.ensureContext() || !this.ctx || !this.masterGain) {
      this.enabled = false;
      return false;
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.enabled = !this.enabled;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(this.enabled ? 0.09 : 0.0001, now + 0.65);

    if (this.enabled) {
      this.playClick();
    }
    return this.enabled;
  }

  public setScrollProgress(progress: number): void {
    if (!this.enabled || !this.ctx || !this.filter) return;
    const clamped = Math.max(0, Math.min(1, progress));
    // Shift warmth softly across the scroll arc: warm -> brighter cool -> warm
    const wave = Math.sin(clamped * Math.PI);
    const targetFreq = 240 + wave * 340;
    this.filter.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.15);
  }

  public playHover(): void {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.045);

    gain.gain.setValueAtTime(0.018, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  public playClick(): void {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.085);

    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.095);
  }
}

export const soundEngine = new SoundEngine();
