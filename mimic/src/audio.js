// Procedural Web Audio API sound system for MIMIC
// Zero external audio assets required; all foley, drones, servos, doors, and robot chirps are synthesized.

export class SoundEngine {
  constructor(initialVolume = 0.65) {
    this.ctx = null;
    this.master = null;
    this.volume = initialVolume;
    this.initialized = false;
    this.muted = false;
    this.droneGain = null;
    this.reactorGain = null;
    this.lastFootstep = 0;
    this.lastServo = 0;
  }

  unlock() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.volume;
      this.master.connect(this.ctx.destination);
      this.startAmbience();
      this.initialized = true;
    } catch {
      // Audio unavailable
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.05);
    }
  }

  startAmbience() {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;

    // Low atmospheric facility hum
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    this.droneGain = this.ctx.createGain();
    osc1.type = 'sawtooth';
    osc1.frequency.value = 46;
    osc2.type = 'triangle';
    osc2.frequency.value = 69.3;
    filter.type = 'lowpass';
    filter.frequency.value = 120;
    this.droneGain.gain.value = 0.08;
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(this.droneGain);
    this.droneGain.connect(this.master);
    osc1.start(now);
    osc2.start(now);

    // Reactor harmonic (scales up with powerLevel)
    const rOsc = this.ctx.createOscillator();
    const rFilter = this.ctx.createBiquadFilter();
    this.reactorGain = this.ctx.createGain();
    rOsc.type = 'sawtooth';
    rOsc.frequency.value = 92;
    rFilter.type = 'bandpass';
    rFilter.frequency.value = 180;
    rFilter.Q.value = 2.5;
    this.reactorGain.gain.value = 0.008;
    rOsc.connect(rFilter);
    rFilter.connect(this.reactorGain);
    this.reactorGain.connect(this.master);
    rOsc.start(now);

    // Soft filtered air noise
    const bufSize = this.ctx.sampleRate * 2;
    const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (last + 0.02 * white) / 1.02;
      last = data[i];
      data[i] *= 2.4;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const nFilter = this.ctx.createBiquadFilter();
    nFilter.type = 'lowpass';
    nFilter.frequency.value = 260;
    const nGain = this.ctx.createGain();
    nGain.gain.value = 0.055;
    noise.connect(nFilter);
    nFilter.connect(nGain);
    nGain.connect(this.master);
    noise.start(now);
  }

  setReactorLevel(level01) {
    if (!this.reactorGain || !this.ctx) return;
    this.reactorGain.gain.setTargetAtTime(0.01 + level01 * 0.075, this.ctx.currentTime, 0.8);
  }

  _noiseBurst(duration, freq, Q = 1.0, gainAmt = 0.1) {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    const count = Math.max(128, Math.floor(this.ctx.sampleRate * duration));
    const buf = this.ctx.createBuffer(1, count, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < count; i++) data[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.value = freq;
    flt.Q.value = Q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gainAmt, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    src.connect(flt);
    flt.connect(g);
    g.connect(this.master);
    src.start(now);
    src.stop(now + duration);
  }

  playFootstep(sprinting = false) {
    if (!this.ctx || !this.master) return;
    const now = performance.now();
    const minGap = sprinting ? 290 : 450;
    if (now - this.lastFootstep < minGap) return;
    this.lastFootstep = now;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    const base = 75 + Math.random() * 22;
    osc.frequency.setValueAtTime(base, t);
    osc.frequency.exponentialRampToValueAtTime(34, t + 0.09);
    g.gain.setValueAtTime(sprinting ? 0.16 : 0.1, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.12);

    this._noiseBurst(0.06, 950 + Math.random() * 350, 2.2, sprinting ? 0.055 : 0.032);
  }

  playJump() {
    this._noiseBurst(0.14, 420, 1.5, 0.07);
  }

  playLand(intensity = 0.7) {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.frequency.setValueAtTime(92, t);
    osc.frequency.exponentialRampToValueAtTime(28, t + 0.14);
    g.gain.setValueAtTime(0.18 * Math.min(1, intensity), t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.17);
  }

  playPickup() {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, t);
    osc.frequency.exponentialRampToValueAtTime(520, t + 0.09);
    g.gain.setValueAtTime(0.11, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.12);
    this._noiseBurst(0.05, 1600, 3.0, 0.04);
  }

  playDrop(heavy = false, volumeScale = 1) {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(heavy ? 115 : 190, t);
    osc.frequency.exponentialRampToValueAtTime(heavy ? 32 : 55, t + 0.15);
    g.gain.setValueAtTime((heavy ? 0.2 : 0.11) * volumeScale, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.17);
    this._noiseBurst(0.08, heavy ? 520 : 1200, 1.8, (heavy ? 0.09 : 0.04) * volumeScale);
  }

  playDoor(opening = true) {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    // Pneumatic hiss
    this._noiseBurst(0.45, opening ? 1400 : 900, 1.2, 0.085);
    // Mechanical servo slide
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(opening ? 78 : 138, t);
    osc.frequency.linearRampToValueAtTime(opening ? 145 : 70, t + 0.55);
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.value = 320;
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
    osc.connect(flt);
    flt.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.62);
  }

  playBatteryInsert() {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const freqs = [220, 330, 440, 660];
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      const st = t + idx * 0.065;
      osc.frequency.setValueAtTime(f, st);
      g.gain.setValueAtTime(0.11, st);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.28);
      osc.connect(g);
      g.connect(this.master);
      osc.start(st);
      osc.stop(st + 0.3);
    });
  }

  playPowerRestore() {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(42, t);
    osc.frequency.exponentialRampToValueAtTime(210, t + 1.8);
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(160, t);
    flt.frequency.exponentialRampToValueAtTime(1200, t + 1.7);
    g.gain.setValueAtTime(0.01, t);
    g.gain.linearRampToValueAtTime(0.18, t + 0.4);
    g.gain.exponentialRampToValueAtTime(0.001, t + 2.3);
    osc.connect(flt);
    flt.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 2.35);
    this.playBatteryInsert();
  }

  playRepairWrench() {
    this._noiseBurst(0.1, 2200, 4.5, 0.09);
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(520, t);
    osc.frequency.exponentialRampToValueAtTime(180, t + 0.09);
    g.gain.setValueAtTime(0.07, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.12);
  }

  playSpark(volumeScale = 0.7) {
    this._noiseBurst(0.09, 3400 + Math.random() * 1600, 2.0, 0.06 * volumeScale);
  }

  playRobotChirp(robotType = 'companion', mood = 'curious', volumeScale = 1.0) {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const baseMap = {
      worker: 210,
      engineer: 360,
      guard: 145,
      explorer: 520,
      companion: 440,
    };
    const base = baseMap[robotType] || 360;
    const patterns = {
      curious: [1, 1.25],
      learn: [1, 1.25, 1.5, 1.85],
      confused: [1.15, 0.85, 0.92],
      alert: [1.4, 1.4, 1.1],
      happy: [1, 1.33, 1.5],
      share: [1.2, 1.5, 1.2],
    };
    const notes = patterns[mood] || patterns.curious;
    notes.forEach((mul, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = robotType === 'guard' ? 'square' : robotType === 'worker' ? 'triangle' : 'sine';
      const st = t + idx * 0.075;
      osc.frequency.setValueAtTime(base * mul, st);
      osc.frequency.exponentialRampToValueAtTime(base * mul * 1.06, st + 0.055);
      g.gain.setValueAtTime(0.06 * volumeScale, st);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.085);
      osc.connect(g);
      g.connect(this.master);
      osc.start(st);
      osc.stop(st + 0.095);
    });
  }

  playServo(volumeScale = 0.5) {
    if (!this.ctx || !this.master) return;
    const now = performance.now();
    if (now - this.lastServo < 380) return;
    this.lastServo = now;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, t);
    osc.frequency.linearRampToValueAtTime(220, t + 0.09);
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.value = 600;
    g.gain.setValueAtTime(0.018 * volumeScale, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    osc.connect(flt);
    flt.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.12);
  }

  playUiClick() {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(680, t);
    osc.frequency.exponentialRampToValueAtTime(420, t + 0.04);
    g.gain.setValueAtTime(0.05, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.06);
  }

  playDenied() {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 2; i++) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'square';
      const st = t + i * 0.11;
      osc.frequency.setValueAtTime(180 - i * 35, st);
      g.gain.setValueAtTime(0.075, st);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.09);
      osc.connect(g);
      g.connect(this.master);
      osc.start(st);
      osc.stop(st + 0.1);
    }
  }

  playAlarmPulse(urgent = false) {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    const hi = urgent ? 620 : 420;
    const lo = urgent ? 340 : 250;
    osc.frequency.setValueAtTime(hi, t);
    osc.frequency.linearRampToValueAtTime(lo, t + 0.34);
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.value = urgent ? 1300 : 880;
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(urgent ? 0.12 : 0.075, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
    osc.connect(flt);
    flt.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.4);
  }

  playCountdownTick(finalSeconds = false) {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(finalSeconds ? 980 : 720, t);
    g.gain.setValueAtTime(finalSeconds ? 0.09 : 0.05, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.09);
  }

  playSystemCollapse() {
    if (!this.ctx || !this.master) return;
    const t = this.ctx.currentTime;
    // Heavy descending turbine / grid death boom
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(165, t);
    osc.frequency.exponentialRampToValueAtTime(22, t + 3.4);
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(950, t);
    flt.frequency.exponentialRampToValueAtTime(75, t + 3.2);
    g.gain.setValueAtTime(0.24, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 3.6);
    osc.connect(flt);
    flt.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 3.7);
    this._noiseBurst(0.95, 620, 0.9, 0.14);
    if (this.droneGain) {
      this.droneGain.gain.setTargetAtTime(0.008, t, 0.8);
    }
    if (this.reactorGain) {
      this.reactorGain.gain.setTargetAtTime(0.001, t, 0.5);
    }
  }

  restoreAmbience() {
    if (!this.ctx) return;
    if (this.droneGain) this.droneGain.gain.setTargetAtTime(0.08, this.ctx.currentTime, 0.6);
  }
}
