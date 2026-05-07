// ==============================================================
// MenuScreen.jsx
// Tela inicial do jogo 
// ==============================================================

import { motion } from 'framer-motion';
import { useGame, SCREENS } from '../context/GameContext.jsx';
import { DecorativeFrame } from '../components/DecorativeFrame.jsx';
import { useAudio } from '../hooks/useAudio.js';

export const MenuScreen = () => {
  const { setScreen, record } = useGame();
  const { playSfx } = useAudio();

  const go = (target) => {
    playSfx('click');
    setScreen(target);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
        }}
        className="w-full max-w-2xl text-center"
      >
        {/* Pixel art */}
        <motion.p
          variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          className="label-eyebrow mb-6"
        >
          Jogo Educativo · Fauna do Pantanal
        </motion.p>

        <motion.div
          variants={{ hidden: { opacity: 0, scaleX: 0.6 }, visible: { opacity: 1, scaleX: 1 } }}
          className="text-pantanal-ochre mb-4"
        >
          <DecorativeFrame className="w-48 h-6 mx-auto" />
        </motion.div>

        {/* Título */}
        <motion.h1
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="font-display text-3xl md:text-5xl lg:text-6xl leading-[1.2] text-pantanal-paper mb-2"
        >
          Pantanal
          <span className="block text-pantanal-ochre mt-3">
            Sonoro
          </span>
        </motion.h1>

        <motion.div
          variants={{ hidden: { opacity: 0, scaleX: 0.6 }, visible: { opacity: 1, scaleX: 1 } }}
          className="text-pantanal-ochre mb-8"
        >
          <DecorativeFrame className="w-48 h-6 mx-auto" />
        </motion.div>

        {/* Subtítulo */}
        <motion.p
          variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
          className="text-pantanal-sand/85 text-lg md:text-xl max-w-md mx-auto mb-12 leading-relaxed"
        >
          Escute. Memorize. Reproduza a sequência sonora dos animais do maior
          ecossistema alagado do mundo.
        </motion.p>

        {/* Botões */}
        <motion.div
          variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
          className="flex flex-col items-center gap-3 md:gap-4"
        >
          <button onClick={() => go(SCREENS.GAME)} className="btn-primary w-full max-w-xs">
            Jogar
          </button>
          <button onClick={() => go(SCREENS.CURIOSITIES)} className="btn-ghost w-full max-w-xs">
            Curiosidades
          </button>
          <button onClick={() => go(SCREENS.SETTINGS)} className="btn-ghost w-full max-w-xs">
            Configurações
          </button>
          <button onClick={() => go(SCREENS.CREDITS)} className="btn-ghost w-full max-w-xs">
            Créditos
          </button>
        </motion.div>

        {/* Recorde local */}
        {record.score > 0 && (
          <motion.div
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
            className="mt-12 text-pantanal-sand/60"
          >
            <p className="label-eyebrow mb-2">Seu Recorde</p>
            <p className="font-pixel text-pantanal-ochre text-xs md:text-sm leading-relaxed">
              {record.score} PTS · SEQUÊNCIA {record.longestSequence}
            </p>
          </motion.div>
        )}
      </motion.div>

      {/* Rodapé */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-0 right-0 text-center"
      >
        <p className="font-pixel text-[8px] uppercase tracking-[0.2em] text-pantanal-sand/40">
          Eric Rudy · UFMT
        </p>
      </motion.div>
    </div>
  );
};
