// ==============================================================
// GameScreen.jsx
// Núcleo do jogo. Mecânica "Genius Sonoro":
//   1. PHASE_DEMO  — o jogo toca a sequência (acrescenta 1 por rodada)
//   2. PHASE_INPUT — jogador reproduz a sequência clicando nas cartas
//   3. Acerto completo → +1 ponto, próxima rodada com sequência maior
//   4. Erro em qualquer clique → encerra jogo, vai para GameOverScreen
//
// Pontuação: 1 ponto por sequência completada corretamente.
// ==============================================================

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame, SCREENS } from '../context/GameContext.jsx';
import { useAudio } from '../hooks/useAudio.js';
import { useTimer, formatTime } from '../hooks/useTimer.js';
import { getAnimalsForDifficulty } from '../data/animals.js';
import { AnimalCard } from '../components/AnimalCard.jsx';

const PHASE = {
  READY: 'ready',
  DEMO: 'demo',
  INPUT: 'input',
  FEEDBACK: 'feedback',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export const GameScreen = () => {
  const { setScreen, finishGame, difficulty } = useGame();
  const { playAnimal, playSfx } = useAudio();
  const timer = useTimer();

  const [animals] = useState(() => getAnimalsForDifficulty(difficulty.cardCount));
  const [phase, setPhase] = useState(PHASE.READY);
  const [sequence, setSequence] = useState([]);
  const [playerInput, setPlayerInput] = useState([]);
  const [highlightedId, setHighlightedId] = useState(null);
  const [wrongCardId, setWrongCardId] = useState(null);
  const [score, setScore] = useState(0);

  const phaseRef = useRef(phase);
  useEffect(() => { phaseRef.current = phase; }, [phase]);

  // Ref espelhando playerInput — evita stale closure quando o jogador
  // clica rápido (state atualiza assíncrono, ref atualiza síncrono).
  const playerInputRef = useRef([]);
  useEffect(() => { playerInputRef.current = playerInput; }, [playerInput]);

  // Bloqueio anti double-click. Quando true, ignora qualquer clique
  // novo (durante FEEDBACK, demo, ou processamento de erro/acerto).
  const processingRef = useRef(false);

  const extendSequence = useCallback(() => {
    const next = animals[Math.floor(Math.random() * animals.length)];
    setSequence((s) => [...s, next.id]);
  }, [animals]);

  const playSequence = useCallback(async (seq) => {
    setPhase(PHASE.DEMO);
    await sleep(600);

    for (let i = 0; i < seq.length; i++) {
      const animal = animals.find((a) => a.id === seq[i]) || null;
      if (!animal) continue;
      // Hard mode: não pisca a carta
      if (difficulty.showHint) setHighlightedId(animal.id);
      await playAnimal(animal);
      setHighlightedId(null);
      await sleep(280);
    }

    // Reset síncrono (ref) + assíncrono (state) do input do jogador
    playerInputRef.current = [];
    setPlayerInput([]);
    setPhase(PHASE.INPUT);
  }, [animals, difficulty.showHint, playAnimal]);

  // Quando a sequência muda, dispara a demo
  useEffect(() => {
    if (sequence.length === 0) return;
    playSequence(sequence);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sequence]);

  const handleStart = () => {
    timer.start();
    setPhase(PHASE.DEMO);
    extendSequence();
  };

  const handleCardClick = async (animal) => {
    // Trava 1: só aceita cliques durante PHASE.INPUT
    if (phaseRef.current !== PHASE.INPUT) return;
    // Trava 2: só aceita 1 clique por vez (evita double-tap)
    if (processingRef.current) return;
    processingRef.current = true;

    // Lê estado ATUAL via ref (não via closure desatualizado)
    const currentInput = playerInputRef.current;
    const idx = currentInput.length;
    const expectedId = sequence[idx];

    if (animal.id === expectedId) {
      // ────────  ACERTOU  ────────
      // Atualiza input IMEDIATAMENTE para liberar próximo clique sem delay
      const newInput = [...currentInput, animal.id];
      playerInputRef.current = newInput;
      setPlayerInput(newInput);

      const completedRound = newInput.length === sequence.length;

      setHighlightedId(animal.id);

      if (completedRound) {
        // ─── Última carta da sequência: ESPERA o som terminar ───
        // Evita atropelar a demo da próxima rodada por cima do
        // som que ainda está tocando.
        setPhase(PHASE.FEEDBACK);
        setScore((s) => s + 1);
        await playAnimal(animal);
        setHighlightedId(null);

        // Pequena pausa estética antes de tocar a próxima sequência
        await sleep(500);
        extendSequence();
        processingRef.current = false;
      } else {
        // ─── Meio da sequência: fire-and-forget, libera clique rápido ───
        playAnimal(animal);
        setTimeout(() => setHighlightedId(null), 350);
        processingRef.current = false;
      }
    } else {
      // ────────  ERROU  ────────
      setPhase(PHASE.FEEDBACK);
      setWrongCardId(animal.id);
      playAnimal(animal);  // toca o som da carta errada também
      playSfx('wrong');
      timer.stop();
      await sleep(900);

      finishGame({
        score,
        longestSequence: sequence.length,
        time: timer.elapsed,
        animals,
        finalSequence: sequence,
        difficulty: difficulty.id,
      });
      // não precisa liberar processingRef — a tela vai pra GameOver
    }
  };

  const getCardState = (animal) => {
    if (wrongCardId === animal.id) return 'wrong';
    if (highlightedId === animal.id) return 'playing';
    if (phase === PHASE.DEMO || phase === PHASE.FEEDBACK) return 'disabled';
    return 'idle';
  };

  // Detecta tela larga reativamente (atualiza ao redimensionar)
  const [isWide, setIsWide] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  useEffect(() => {
    const handler = () => setIsWide(window.innerWidth >= 1024);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  // Distribuição em linhas/colunas otimizada por dificuldade.
  // Como as cartas têm altura saturada (h-full) e proporção 3/4,
  // o número de colunas determina o tamanho final: mais colunas = cartas menores.
  // Em desktop largo o difícil ganha 4 colunas; em telas menores volta a 3.
  const cardsPerRow = difficulty.cardCount <= 6
    ? 3
    : difficulty.cardCount <= 9
      ? 3
      : (isWide ? 4 : 3);

  const handleQuit = () => {
    playSfx('click');
    timer.stop();
    setScreen(SCREENS.MENU);
  };

  // ────────────────────────  PHASE READY  ────────────────────────
  if (phase === PHASE.READY) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <p className="label-eyebrow mb-3">{difficulty.label} · {difficulty.cardCount} cartas</p>
          <h2 className="font-display text-2xl md:text-3xl text-pantanal-paper mb-4 leading-tight">
            Pronto?
          </h2>
          <p className="text-pantanal-sand/85 text-lg md:text-xl mb-8 leading-relaxed">
            Ouça com atenção. O jogo vai tocar uma sequência de sons e indicar
            as cartas. Sua missão é repetir clicando na mesma ordem.
          </p>
          <button onClick={handleStart} className="btn-primary">Começar</button>
          <button
            onClick={handleQuit}
            className="block mx-auto mt-6 font-pixel text-[10px] uppercase tracking-[0.2em] text-pantanal-sand/60 hover:text-pantanal-ochre transition-colors"
          >
            ← VOLTAR AO MENU
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="h-[100dvh] flex flex-col px-4 py-4 md:px-8 md:py-6 overflow-hidden">
      {/* Barra superior — altura fixa */}
      <header className="flex-shrink-0 flex items-center justify-between gap-4 mb-3 md:mb-5 max-w-7xl w-full mx-auto">
        <button
          onClick={handleQuit}
          className="font-pixel text-[10px] uppercase tracking-[0.2em] text-pantanal-sand/60 hover:text-pantanal-ochre transition-colors"
          aria-label="Sair do jogo"
        >
          ← SAIR
        </button>

        <div className="flex items-center gap-5 md:gap-10">
          <Stat label="PONTOS" value={score} />
          <Stat label="SEQUÊNCIA" value={sequence.length} />
          <Stat label="TEMPO" value={formatTime(timer.elapsed)} />
        </div>
      </header>

      {/* Indicador de fase — altura fixa */}
      <div className="flex-shrink-0 text-center mb-3 md:mb-5 h-8 md:h-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={phase}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3 }}
          >
            {phase === PHASE.DEMO && (
              <p className="font-display text-sm md:text-base text-pantanal-ochre">
                Ouça a sequência…
              </p>
            )}
            {phase === PHASE.INPUT && (
              <p className="font-display text-sm md:text-base text-pantanal-paper">
                Sua vez. Reproduza{' '}
                <span className="font-pixel text-pantanal-ochre text-xs ml-1">
                  {playerInput.length}/{sequence.length}
                </span>
              </p>
            )}
            {phase === PHASE.FEEDBACK && wrongCardId && (
              <p className="font-display text-sm md:text-base text-pantanal-sunset">
                Não foi dessa vez…
              </p>
            )}
            {phase === PHASE.FEEDBACK && !wrongCardId && (
              <p className="font-display text-sm md:text-base text-pantanal-sage">
                Sequência completa! +1 ponto
              </p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Grid de cartas — flex-1 ocupa restante. min-h-0 é CRUCIAL para
          flex-children com overflow não estourarem o container.
          O grid usa auto-cols (largura natural da carta) e fica centralizado
          horizontalmente, eliminando vazios entre colunas. */}
      <main className="flex-1 min-h-0 w-full flex items-center justify-center px-2">
        <div
          className="grid h-full gap-3 md:gap-4 lg:gap-5"
          style={{
            gridTemplateColumns: `repeat(${cardsPerRow}, auto)`,
            gridTemplateRows: `repeat(${Math.ceil(animals.length / cardsPerRow)}, minmax(0, 1fr))`,
          }}
        >
          {animals.map((animal, i) => (
            <AnimalCard
              key={animal.id}
              animal={animal}
              state={getCardState(animal)}
              onClick={handleCardClick}
              index={i}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

// Estatística com label + valor (ambos em pixel art)
const Stat = ({ label, value }) => (
  <div className="text-right md:text-center">
    <p className="font-pixel text-[8px] uppercase tracking-[0.16em] text-pantanal-sand/60 mb-1">
      {label}
    </p>
    <p className="font-pixel text-pantanal-ochre text-base md:text-lg">
      {value}
    </p>
  </div>
);
