// ==============================================================
// GameOverScreen.jsx
// Tela de fim de partida:
//   - Pontuação, sequência mais longa, tempo
//   - Sequência final visualizada
//   - Curiosidade científica do último animal (atende ao briefing)
//   - Comparação com recorde
// ==============================================================

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useGame, SCREENS } from '../context/GameContext.jsx';
import { useAudio } from '../hooks/useAudio.js';
import { findAnimal } from '../data/animals.js';
import { formatTime } from '../hooks/useTimer.js';
import { DecorativeFrame } from '../components/DecorativeFrame.jsx';

export const GameOverScreen = () => {
  const { lastResult, setScreen, record } = useGame();
  const { playSfx } = useAudio();

  useEffect(() => {
    playSfx('win');
  }, [playSfx]);

  const featuredAnimal = useMemo(() => {
    if (!lastResult?.finalSequence?.length) return null;
    const lastId = lastResult.finalSequence[lastResult.finalSequence.length - 1];
    return findAnimal(lastId);
  }, [lastResult]);

  if (!lastResult) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <button onClick={() => setScreen(SCREENS.MENU)} className="btn-primary">
          Voltar ao menu
        </button>
      </div>
    );
  }

  const isNewRecord = lastResult.score > 0 && lastResult.score >= record.score;

  return (
    <div className="min-h-screen px-6 py-10 md:py-14">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.1 } },
        }}
        className="max-w-2xl mx-auto"
      >
        <motion.div
          variants={{ hidden: { opacity: 0, y: -10 }, visible: { opacity: 1, y: 0 } }}
          className="text-center mb-2"
        >
          <p className="label-eyebrow">
            {isNewRecord ? 'Novo Recorde' : 'Fim de partida'}
          </p>
        </motion.div>

        <motion.h2
          variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          className="font-display text-2xl md:text-3xl lg:text-4xl text-center text-pantanal-paper mb-2 leading-tight"
        >
          {isNewRecord ? 'Imbatível.' : 'Bom trabalho.'}
        </motion.h2>

        <motion.div
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          className="text-pantanal-ochre mb-10"
        >
          <DecorativeFrame className="w-48 h-6 mx-auto" />
        </motion.div>

        {/* Métricas principais */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="grid grid-cols-3 gap-3 md:gap-6 mb-10"
        >
          <Metric label="PONTOS" value={lastResult.score} highlight />
          <Metric label="SEQUÊNCIA" value={lastResult.longestSequence} />
          <Metric label="TEMPO" value={formatTime(lastResult.time)} />
        </motion.div>

        {/* Curiosidade do último animal */}
        {featuredAnimal && (
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="paper-card editorial-border rounded-md p-6 md:p-8 mb-8 shadow-card"
          >
            <p className="label-eyebrow !text-pantanal-clay/70 mb-4 text-center">
              Você sabia? · {featuredAnimal.category}
            </p>

            {/* Imagem grande, centralizada */}
            <div className="flex justify-center mb-5">
              <FeaturedImage animal={featuredAnimal} />
            </div>

            <div className="text-center">
              <h3 className="font-display text-2xl md:text-3xl text-pantanal-coffee mb-1">
                {featuredAnimal.name}
              </h3>
              <p className="font-display italic text-sm text-pantanal-clay mb-4">
                {featuredAnimal.scientific}
              </p>
              <p className="text-pantanal-coffee/85 text-base md:text-lg leading-relaxed max-w-xl mx-auto">
                {featuredAnimal.facts[0]}
              </p>
            </div>
          </motion.div>
        )}

        {/* Sequência final */}
        {lastResult.finalSequence?.length > 0 && (
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="mb-10"
          >
            <p className="label-eyebrow text-center mb-3">A sequência final</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {lastResult.finalSequence.map((id, i) => {
                const a = findAnimal(id);
                if (!a) return null;
                return <SequenceThumb key={`${id}-${i}`} animal={a} index={i} />;
              })}
            </div>
          </motion.div>
        )}

        {/* Botões */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
        >
          <button
            onClick={() => {
              playSfx('click');
              setScreen(SCREENS.GAME);
            }}
            className="btn-primary w-full sm:w-auto"
          >
            Jogar de novo
          </button>
          <button
            onClick={() => {
              playSfx('click');
              setScreen(SCREENS.MENU);
            }}
            className="btn-ghost w-full sm:w-auto"
          >
            Voltar ao menu
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

// Imagem grande do animal em destaque na seção "Você sabia?".
// Tenta carregar a foto real; cai pra emoji grande se não conseguir.
const FeaturedImage = ({ animal }) => {
  const [imgError, setImgError] = useState(false);
  return (
    <div
      className="w-40 h-40 md:w-56 md:h-56 rounded-md overflow-hidden border-2 border-pantanal-coffee/15 shadow-md"
      style={{ backgroundColor: `${animal.color}25` }}
    >
      {!imgError ? (
        <img
          src={`${import.meta.env.BASE_URL}images/${animal.imageFile}`}
          alt={animal.name}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
          style={{ objectPosition: animal.focus || 'center' }}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-7xl md:text-8xl">
          {animal.emoji}
        </div>
      )}
    </div>
  );
};

// Miniatura de animal usada na "sequência final".
// Tenta carregar a foto real; cai pra emoji se não conseguir.
const SequenceThumb = ({ animal }) => {
  const [imgError, setImgError] = useState(false);
  return (
    <div
      className="w-12 h-12 md:w-14 md:h-14 rounded-md overflow-hidden border border-pantanal-paper/15"
      style={{ backgroundColor: `${animal.color}30` }}
      title={animal.name}
    >
      {!imgError ? (
        <img
          src={`${import.meta.env.BASE_URL}images/${animal.imageFile}`}
          alt={animal.name}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
          style={{ objectPosition: animal.focus || 'center' }}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-2xl md:text-3xl">
          {animal.emoji}
        </div>
      )}
    </div>
  );
};

const Metric = ({ label, value, highlight = false }) => (
  <div className="text-center paper-card editorial-border rounded-md py-5 px-3 shadow-card">
    <p className="font-pixel text-[8px] uppercase tracking-[0.16em] text-pantanal-coffee/70 mb-2">
      {label}
    </p>
    <p
      className={`font-pixel text-2xl md:text-4xl leading-none ${
        highlight ? 'text-pantanal-clay' : 'text-pantanal-coffee'
      }`}
    >
      {value}
    </p>
  </div>
);
