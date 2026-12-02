import { rand } from './utils.js';

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.noiseBuffer = null;
    this.lastFoot = 0;
    this.ambientStarted = false;
  }

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.46;
    this.master.connect(this.ctx.destination);
    const len = this.ctx.sampleRate * 2;
    this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.4;
    }
    this.startAmbient();
  }

  resume() {
    this.init();
    if (this.ctx?.state === 'suspended') this.ctx.resume();
  }

  setMuted(v) {
    this.muted = v;
    if (this.master) this.master.gain.setTargetAtTime(v ? 0 : 0.46, this.ctx.currentTime, 0.04);
  }

  noise(dur, vol, filterType = 'lowpass', freq = 1200, q = 0.7, when = 0) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime + when;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const f = this.ctx.createBiquadFilter();
    f.type = filterType;
    f.frequency.setValueAtTime(freq, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(40, freq * 0.24), t + dur);
    f.Q.value = q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(this.master);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  tone(freq, dur, vol = 0.1, type = 'sine', slide = null, when = 0) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime + when;
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, slide), t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  gunshot(kind = 'rifle') {
    this.resume();
    const conf = {
      rifle: { v: 0.28, d: 0.15, f: 1900, low: 105, thump: 92 },
      smg: { v: 0.2, d: 0.1, f: 2400, low: 140, thump: 130 },
      pistol: { v: 0.21, d: 0.11, f: 2100, low: 120, thump: 110 },
      shotgun: { v: 0.4, d: 0.28, f: 1100, low: 62, thump: 55 },
      sniper: { v: 0.46, d: 0.38, f: 1300, low: 52, thump: 48 },
      rocket: { v: 0.36, d: 0.5, f: 700, low: 38, thump: 40 },
    }[kind] || { v: 0.25, d: 0.15, f: 1800, low: 100, thump: 90 };
    this.noise(conf.d, conf.v, 'lowpass', conf.f, 0.8);
    this.noise(conf.d * 0.5, conf.v * 0.55, 'highpass', 1600, 0.6);
    this.tone(conf.thump, 0.16, conf.v * 0.8, 'sine', 32);
    this.tone(conf.low, 0.08, conf.v * 0.35, 'triangle', 30);
  }

  explosion(distance = 0) {
    this.resume();
    const atten = Math.max(0.12, 1 - distance / 90);
    this.noise(1.15, 0.5 * atten, 'lowpass', 500, 0.6);
    this.tone(55, 0.9, 0.5 * atten, 'sine', 18);
    this.noise(0.22, 0.3 * atten, 'highpass', 900, 0.4);
    this.tone(120, 0.18, 0.16 * atten, 'square', 40);
  }

  flesh() {
    this.resume();
    this.noise(0.11, 0.22, 'lowpass', 600, 0.9);
    this.tone(95, 0.1, 0.1, 'triangle', 40);
  }

  headshot() {
    this.resume();
    this.noise(0.12, 0.28, 'highpass', 900, 0.7);
    this.tone(160, 0.1, 0.1, 'square', 60);
  }

  bone() {
    this.noise(0.09, 0.18, 'bandpass', 1800, 1.6);
    this.tone(310, 0.08, 0.06, 'square', 130);
  }

  impact() {
    this.noise(0.05, 0.08, 'highpass', 2600, 0.6);
  }

  reload() {
    this.resume();
    this.tone(440, 0.035, 0.07, 'square', 330);
    this.tone(260, 0.04, 0.05, 'square', 180, 0.13);
    this.tone(620, 0.03, 0.05, 'square', 520, 0.38);
  }

  empty() {
    this.tone(720, 0.035, 0.05, 'square', 440);
  }

  footstep(heavy = false) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (now - this.lastFoot < 0.09) return;
    this.lastFoot = now;
    this.noise(0.08, heavy ? 0.09 : 0.055, 'lowpass', 310, 0.8);
  }

  zombie() {
    this.resume();
    const base = rand(65, 110);
    this.tone(base, 0.8, 0.055, 'sawtooth', base * 0.6);
    this.noise(0.55, 0.035, 'bandpass', rand(300, 600), 1.3);
  }

  scream() {
    this.resume();
    const base = rand(220, 350);
    this.tone(base, 0.5, 0.05, 'sawtooth', base * 1.35);
    this.noise(0.4, 0.035, 'bandpass', 900, 1.1);
  }

  pickup() {
    this.resume();
    this.tone(520, 0.06, 0.08, 'square', 780);
    this.tone(780, 0.09, 0.06, 'square', 1040, 0.07);
  }

  ui() {
    if (!this.ctx) return;
    this.tone(900, 0.025, 0.025, 'square', 700);
  }

  laser(on) {
    if (!this.ctx) return;
    this.tone(on ? 880 : 440, 0.045, 0.035, 'sine', on ? 1100 : 330);
  }

  lightning() {
    this.resume();
    this.noise(0.55, 0.4, 'highpass', 2800, 0.4);
    this.tone(70, 0.5, 0.25, 'sawtooth', 30);
    this.noise(0.16, 0.3, 'lowpass', 1400, 0.4);
  }

  whoosh() {
    this.noise(0.35, 0.12, 'bandpass', 700, 1.4);
  }

  thud() {
    this.noise(0.1, 0.1, 'lowpass', 200, 0.8);
    this.tone(75, 0.1, 0.08, 'sine', 35);
  }

  startAmbient() {
    if (this.ambientStarted || !this.ctx) return;
    this.ambientStarted = true;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 280;
    const g = this.ctx.createGain();
    g.gain.value = 0.013;
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.08;
    const lg = this.ctx.createGain();
    lg.gain.value = 0.006;
    lfo.connect(lg).connect(g.gain);
    src.connect(f).connect(g).connect(this.master);
    src.start();
    lfo.start();
    // distant birds / insect texture
    setInterval(() => {
      if (this.muted || Math.random() > 0.45) return;
      this.tone(rand(1400, 2500), 0.035, 0.012, 'sine', rand(1800, 3000));
    }, 2600);
  }
}
