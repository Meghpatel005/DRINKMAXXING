import type { ReactionType } from '../types/game';

class BarSoundEngine {
  private ctx: AudioContext | null = null;
  private pourInterval: number | null = null;
  private shakeInterval: number | null = null;
  public muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  playClick(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(860, ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.06);
  }

  playIceClink(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    [1950, 2480].forEach((freq, idx) => {
      const t = ctx.currentTime + idx * 0.055;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.14);
    });
  }

  startPourSound(): void {
    if (this.pourInterval !== null) return;
    this.playGlug();
    this.pourInterval = window.setInterval(() => {
      this.playGlug();
    }, 145);
  }

  stopPourSound(): void {
    if (this.pourInterval !== null) {
      window.clearInterval(this.pourInterval);
      this.pourInterval = null;
    }
  }

  startShakeLoop(): void {
    if (this.shakeInterval !== null) return;
    this.playShake();
    this.shakeInterval = window.setInterval(() => {
      this.playShake();
    }, 200);
  }

  stopShakeLoop(): void {
    if (this.shakeInterval !== null) {
      window.clearInterval(this.shakeInterval);
      this.shakeInterval = null;
    }
  }

  private playGlug(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const base = 220 + Math.random() * 110;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(base, t);
    osc.frequency.exponentialRampToValueAtTime(base * 1.55, t + 0.09);
    gain.gain.setValueAtTime(0.065, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.1);
  }

  playShake(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const bufferSize = Math.floor(ctx.sampleRate * 0.12);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.45));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 3200;
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start();
  }

  playGulp(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    [0, 0.28].forEach((offset) => {
      const t = ctx.currentTime + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(170, t);
      osc.frequency.exponentialRampToValueAtTime(410, t + 0.14);
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.16);
    });
  }

  playReaction(reaction: ReactionType): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;

    switch (reaction) {
      case 'shaker_explosion':
        this.playNoiseBurst(0.75, 220, 0.36);
        break;
      case 'anvil_16_tons':
      case 'piano_crush': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(reaction === 'piano_crush' ? 280 : 165, t);
        osc.frequency.exponentialRampToValueAtTime(44, t + 0.4);
        gain.gain.setValueAtTime(0.25, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.48);
        break;
      }
      case 'angel_heaven':
      case 'ufo_abduction': {
        const notes =
          reaction === 'ufo_abduction'
            ? [420, 560, 420, 680, 920]
            : [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = reaction === 'ufo_abduction' ? 'triangle' : 'sine';
          osc.frequency.value = freq;
          const start = t + i * 0.12;
          gain.gain.setValueAtTime(0.12, start);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.65);
          osc.connect(gain).connect(ctx.destination);
          osc.start(start);
          osc.stop(start + 0.65);
        });
        break;
      }
      case 'fire_breath':
        this.playNoiseBurst(0.85, 680, 0.28);
        break;
      case 'electrocuted': {
        for (let i = 0; i < 4; i++) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(i % 2 === 0 ? 110 : 880, t + i * 0.08);
          gain.gain.setValueAtTime(0.14, t + i * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.08 + 0.07);
          osc.connect(gain).connect(ctx.destination);
          osc.start(t + i * 0.08);
          osc.stop(t + i * 0.08 + 0.07);
        }
        break;
      }
      case 'rocket_launch': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(140, t);
        osc.frequency.exponentialRampToValueAtTime(1400, t + 0.65);
        gain.gain.setValueAtTime(0.15, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.72);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.72);
        break;
      }
      case 'shrunk_tiny':
      case 'head_inflate':
      case 'eyes_pop_out': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const up = reaction !== 'shrunk_tiny';
        osc.frequency.setValueAtTime(up ? 210 : 950, t);
        osc.frequency.exponentialRampToValueAtTime(up ? 1150 : 180, t + 0.45);
        gain.gain.setValueAtTime(0.15, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.48);
        break;
      }
      case 'perfect_mix':
      case 'air_guitar':
      case 'disco_fever_collapse': {
        [440, 554.37, 659.25, 880].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.value = freq;
          const start = t + i * 0.09;
          gain.gain.setValueAtTime(0.15, start);
          gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
          osc.connect(gain).connect(ctx.destination);
          osc.start(start);
          osc.stop(start + 0.45);
        });
        break;
      }
      default: {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(260, t);
        osc.frequency.exponentialRampToValueAtTime(85, t + 0.5);
        gain.gain.setValueAtTime(0.13, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.52);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.52);
      }
    }
  }

  private playNoiseBurst(durationSec: number, cutoffHz: number, volume: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const bufferSize = Math.floor(ctx.sampleRate * durationSec);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cutoffHz;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start();
  }
}

export const barAudio = new BarSoundEngine();
