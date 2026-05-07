// ==============================================================
// synthAudio.js
// REDE DE SEGURANÇA: sintetiza sons distintos via Web Audio API
// caso o arquivo .m4a real falhe (404, formato não suportado,
// autoplay bloqueado, etc).
// Cada animal tem assinatura sonora única configurada em
// data/animals.js (campo `synth`).
// ==============================================================

let audioCtx = null;

const getCtx = () => {
  if (!audioCtx) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
};

const playBlip = (ctx, startTime, params) => {
  const {
    type = 'sine',
    baseFreq = 440,
    duration = 0.5,
    vibrato = 0,
    sweep = 0,
    noiseGain = 0,
    gain = 0.2,
  } = params;

  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(baseFreq, startTime);

  if (sweep) {
    osc.frequency.linearRampToValueAtTime(
      Math.max(40, baseFreq + sweep),
      startTime + duration
    );
  }

  if (vibrato) {
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = vibrato;
    lfoGain.gain.value = baseFreq * 0.05;
    lfo.connect(lfoGain).connect(osc.frequency);
    lfo.start(startTime);
    lfo.stop(startTime + duration);
  }

  gainNode.gain.setValueAtTime(0, startTime);
  gainNode.gain.linearRampToValueAtTime(gain, startTime + 0.02);
  gainNode.gain.linearRampToValueAtTime(gain * 0.7, startTime + duration * 0.6);
  gainNode.gain.linearRampToValueAtTime(0, startTime + duration);

  osc.connect(gainNode).connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.05);

  if (noiseGain > 0) {
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.4;

    const noiseSrc = ctx.createBufferSource();
    const noiseGainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = baseFreq * 2;
    filter.Q.value = 0.7;

    noiseGainNode.gain.setValueAtTime(0, startTime);
    noiseGainNode.gain.linearRampToValueAtTime(noiseGain * gain, startTime + 0.03);
    noiseGainNode.gain.linearRampToValueAtTime(0, startTime + duration);

    noiseSrc.buffer = buffer;
    noiseSrc.connect(filter).connect(noiseGainNode).connect(ctx.destination);
    noiseSrc.start(startTime);
    noiseSrc.stop(startTime + duration);
  }
};

export const playSynth = (synth) => {
  const ctx = getCtx();
  if (!ctx) return Promise.resolve();

  const { repeats = 1, gap = 0, duration = 0.5 } = synth;
  const startTime = ctx.currentTime + 0.02;

  for (let i = 0; i < repeats; i++) {
    playBlip(ctx, startTime + i * (duration + gap), synth);
  }

  const totalDuration = repeats * (duration + gap);
  return new Promise((resolve) => setTimeout(resolve, totalDuration * 1000 + 50));
};

export const playFeedback = (kind) => {
  const ctx = getCtx();
  if (!ctx) return;

  const presets = {
    correct: [
      { type: 'sine', baseFreq: 660, duration: 0.12, gain: 0.12 },
      { type: 'sine', baseFreq: 880, duration: 0.18, gain: 0.12 },
    ],
    wrong: [
      { type: 'sawtooth', baseFreq: 200, duration: 0.18, gain: 0.1, sweep: -80 },
      { type: 'sawtooth', baseFreq: 140, duration: 0.25, gain: 0.1, sweep: -60 },
    ],
    click: [{ type: 'sine', baseFreq: 1100, duration: 0.05, gain: 0.06 }],
    win: [
      { type: 'triangle', baseFreq: 523, duration: 0.15, gain: 0.14 },
      { type: 'triangle', baseFreq: 659, duration: 0.15, gain: 0.14 },
      { type: 'triangle', baseFreq: 784, duration: 0.25, gain: 0.14 },
    ],
  };

  const blips = presets[kind] || presets.click;
  let t = ctx.currentTime + 0.01;
  blips.forEach((b) => {
    playBlip(ctx, t, b);
    t += b.duration + 0.02;
  });
};

export const warmupAudio = () => {
  getCtx();
};
