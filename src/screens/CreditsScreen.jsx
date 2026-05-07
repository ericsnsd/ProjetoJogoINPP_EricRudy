// ==============================================================
// CreditsScreen.jsx
// Identificação do contexto, tecnologias e fontes.
// ==============================================================

import { motion } from 'framer-motion';
import { useGame, SCREENS } from '../context/GameContext.jsx';
import { DecorativeFrame } from '../components/DecorativeFrame.jsx';
import { useAudio } from '../hooks/useAudio.js';

const Section = ({ title, children }) => (
  <section className="mb-8">
    <h3 className="font-display text-base md:text-lg text-pantanal-ochre mb-3">
      {title}
    </h3>
    <div className="text-pantanal-sand/90 text-base md:text-lg leading-relaxed space-y-2">
      {children}
    </div>
  </section>
);

export const CreditsScreen = () => {
  const { setScreen } = useGame();
  const { playSfx } = useAudio();

  const goBack = () => {
    playSfx('click');
    setScreen(SCREENS.MENU);
  };

  return (
    <div className="min-h-screen px-6 py-10 md:py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <button
          onClick={goBack}
          className="font-pixel text-[10px] uppercase tracking-[0.2em] text-pantanal-sand/70 hover:text-pantanal-ochre mb-8 transition-colors"
        >
          ← VOLTAR
        </button>

        <p className="label-eyebrow mb-3">Sobre o projeto</p>
        <h2 className="font-display text-2xl md:text-3xl text-pantanal-paper mb-3 leading-tight">
          Créditos
        </h2>
        <DecorativeFrame className="w-32 h-6 text-pantanal-ochre mb-10" />

        {/* Cartão */}
        <div className="paper-card editorial-border rounded-md p-6 md:p-8 mb-10 shadow-card">
          <p className="label-eyebrow !text-pantanal-clay/70 mb-3">Desenvolvido pelo estudante</p>
          <h3 className="font-display text-base md:text-lg text-pantanal-coffee mb-3 leading-tight">
            Eric Vinicius Rudy de Lima
          </h3>
          <p className="font-pixel text-[10px] uppercase tracking-[0.2em] text-pantanal-clay/80">
            Universidade Federal de Mato Grosso · UFMT
          </p>
          <p className="mt-4 text-pantanal-coffee/90 text-base md:text-lg leading-relaxed">
            Protótipo desenvolvido como parte do processo seletivo para vaga de
            bolsista no Perfil 2 — Desenvolvimento de Aplicações Interativas /
            Jogos Educativos.
          </p>
        </div>

        <Section title="Tecnologias">
          <p>
            <strong className="text-pantanal-paper">React 18 + Vite</strong> para
            a aplicação;{' '}
            <strong className="text-pantanal-paper">Tailwind CSS</strong> para o
            sistema de design;{' '}
            <strong className="text-pantanal-paper">Framer Motion</strong> para
            transições e micro-interações;{' '}
            <strong className="text-pantanal-paper">Web Audio API</strong> como
            rede de segurança para os sons.
          </p>
        </Section>

        <Section title="Mecânica">
          <p>
            Inspirada no clássico <em>Genius / Simon</em>, adaptada para
            divulgação científica: o jogador associa sons a animais reais do
            Pantanal e reproduz sequências sonoras crescentes — exercitando
            memória auditiva e identificação de espécies.
          </p>
        </Section>

        <Section title="Sobre os animais">
          <p>
            12 espécies emblemáticas do bioma Pantanal: 4 mamíferos, 4 aves e
            4 répteis/anfíbios. As curiosidades exibidas ao final da partida
            foram redigidas com base em literatura científica e materiais de
            divulgação de instituições como Embrapa Pantanal e WWF-Brasil.
          </p>
        </Section>

        <Section title="Agradecimentos">
          <p>
            À banca avaliadora pela oportunidade e ao Pantanal — patrimônio
            natural mundial — pela inspiração.
          </p>
        </Section>
      </motion.div>
    </div>
  );
};
