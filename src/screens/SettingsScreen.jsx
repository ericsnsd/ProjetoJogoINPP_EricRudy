// ==============================================================
// SettingsScreen.jsx
// Permite escolher a dificuldade. Cada nível tem card explicativo.
// ==============================================================

import { motion } from 'framer-motion';
import { useGame, SCREENS, DIFFICULTIES } from '../context/GameContext.jsx';
import { DecorativeFrame } from '../components/DecorativeFrame.jsx';
import { useAudio } from '../hooks/useAudio.js';

const DIFFICULTY_DESCRIPTIONS = {
  easy: 'Para iniciantes. Apenas 6 cartas; durante a demonstração, a carta brilha mostrando qual é a sequência.',
  medium: 'Equilibrado. 9 cartas no tabuleiro; a carta também brilha durante a demonstração.',
  hard: 'Desafiador. Todas as 12 cartas. Durante a demonstração nada brilha — você só ouve. Pura memória sonora.',
};

export const SettingsScreen = () => {
  const { settings, updateSettings, setScreen } = useGame();
  const { playSfx } = useAudio();

  const goBack = () => {
    playSfx('click');
    setScreen(SCREENS.MENU);
  };

  const selectDifficulty = (id) => {
    playSfx('click');
    updateSettings({ difficultyId: id });
  };

  return (
    <div className="min-h-screen px-6 py-10 md:py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto"
      >
        <button
          onClick={goBack}
          className="font-pixel text-[10px] uppercase tracking-[0.2em] text-pantanal-sand/70 hover:text-pantanal-ochre mb-8 transition-colors"
        >
          ← VOLTAR
        </button>

        <p className="label-eyebrow mb-3">Ajustes</p>
        <h2 className="font-display text-2xl md:text-3xl text-pantanal-paper mb-3 leading-tight">
          Configurações
        </h2>
        <DecorativeFrame className="w-32 h-6 text-pantanal-ochre mb-10" />

        <section>
          <h3 className="font-display text-base md:text-lg text-pantanal-ochre mb-2">
            Nível de dificuldade
          </h3>
          <p className="text-pantanal-sand/85 text-base md:text-lg mb-6 max-w-xl leading-relaxed">
            A dificuldade muda quantos animais entram no jogo e se a carta brilha
            visualmente durante a demonstração da sequência.
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            {Object.values(DIFFICULTIES).map((diff) => {
              const selected = settings.difficultyId === diff.id;
              return (
                <motion.button
                  key={diff.id}
                  onClick={() => selectDifficulty(diff.id)}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`
                    text-left p-5 rounded-md transition-all duration-200
                    paper-card editorial-border
                    ${selected
                      ? 'shadow-card-glow ring-2 ring-pantanal-clay'
                      : 'shadow-card hover:shadow-card-glow opacity-90 hover:opacity-100'}
                  `}
                  aria-pressed={selected}
                >
                  <div className="flex items-baseline justify-between mb-2">
                    <h4 className="font-display text-sm md:text-base text-pantanal-coffee">
                      {diff.label}
                    </h4>
                    <span className="font-pixel text-[10px] font-bold text-pantanal-clay">
                      {diff.cardCount} CARTAS
                    </span>
                  </div>
                  <p className="text-pantanal-coffee/85 text-base leading-relaxed">
                    {DIFFICULTY_DESCRIPTIONS[diff.id]}
                  </p>
                  <div className="mt-3 flex items-center gap-2 text-[9px] font-pixel uppercase tracking-widest text-pantanal-clay/80">
                    <span className={diff.showHint ? 'opacity-100' : 'opacity-30 line-through'}>
                      DICA VISUAL
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        <section className="mt-12 paper-card editorial-border rounded-md p-6">
          <h3 className="font-display text-base md:text-lg text-pantanal-coffee mb-4">
            Como funciona
          </h3>
          <ol className="space-y-2 text-pantanal-coffee/90 text-base md:text-lg list-decimal list-inside leading-relaxed">
            <li>O jogo toca o som de um animal e indica a carta correspondente.</li>
            <li>Você repete a sequência clicando nas cartas certas, na ordem.</li>
            <li>A cada acerto, um novo som é adicionado à sequência.</li>
            <li>Errar uma vez encerra a partida e revela seu placar e tempo.</li>
          </ol>
        </section>
      </motion.div>
    </div>
  );
};
