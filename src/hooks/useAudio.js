// ==============================================================
// useAudio.js
// Hook que reproduz o som de um animal.
//
// ESTRATÉGIA:
//   1. Tenta tocar /public/audio/{animal.audioFile}
//   2. Se a Promise de play() rejeitar, cacheia esse animal como "falhou" e
//      passa a usar playSynth() como fallback.
//
// CAP DE TEMPO: cada som toca por NO MÁXIMO MAX_PLAY_DURATION_MS
// (4 segundos por padrão). Se o áudio for mais curto, ele termina
// naturalmente. Se for mais longo, é PAUSADO em 4s para manter
// o ritmo do jogo.
// ==============================================================

import { useCallback, useRef } from 'react';
import { playSynth, playFeedback, warmupAudio } from '../utils/synthAudio.js';

const MAX_PLAY_DURATION_MS = 3000;

// Caches globais
const audioElementCache = new Map(); // animal.id → HTMLAudioElement
const failedAnimals = new Set();     // animal.id que falharam

const getAudioElement = (animal) => {
  if (audioElementCache.has(animal.id)) {
    return audioElementCache.get(animal.id);
  }
  const url = `${import.meta.env.BASE_URL}audio/${animal.audioFile}`;
  const audio = new Audio(url);
  audio.preload = 'auto';
  audio.volume = 0.85;
  audioElementCache.set(animal.id, audio);
  return audio;
};

// Toca o áudio e resolve quando termina naturalmente OU
// quando atingir o cap (nesse caso, pausa)
const playWithCap = (audio, maxMs) => {
  return new Promise((resolve) => {
    let done = false;

    const finish = (forcePause) => {
      if (done) return;
      done = true;
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      if (forcePause && !audio.paused && !audio.ended) {
        try { audio.pause(); } catch (_) { /* ignora */ }
      }
      resolve();
    };

    const onEnded = () => finish(false);
    const onError = () => finish(false);

    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    setTimeout(() => finish(true), maxMs);
  });
};

export const useAudio = () => {
  const currentAudio = useRef(null);

  const playAnimal = useCallback(async (animal, opts = {}) => {
    if (!animal) return;
    warmupAudio();

    const maxMs = opts.maxMs ?? MAX_PLAY_DURATION_MS;

    // Animais que já falharam  vão direto pro synth
    if (failedAnimals.has(animal.id)) {
      await playSynth(animal.synth);
      return;
    }

    const audio = getAudioElement(animal);

    try {
      // Pausa qualquer áudio anterior (de outro animal)
      if (currentAudio.current && currentAudio.current !== audio) {
        try { currentAudio.current.pause(); } catch (_) { /* ignora */ }
      }
      audio.currentTime = 0;
      currentAudio.current = audio;

      // .play() rejeita em caso de 404, autoplay blocked, formato inválido
      await audio.play();

      // Espera terminar OU cap de 4s
      await playWithCap(audio, maxMs);
    } catch (err) {
      console.warn(`[useAudio] Falha em ${animal.audioFile}, usando synth.`, err);
      failedAnimals.add(animal.id);
      await playSynth(animal.synth);
    }
  }, []);

  const playSfx = useCallback((kind) => {
    playFeedback(kind);
  }, []);

  return { playAnimal, playSfx };
};
