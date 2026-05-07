// ==============================================================
// CuriositiesScreen.jsx
// Hall das Curiosidades: catálogo de algumas espécies,
// agrupadas por categoria, cada uma com sua ficha
// foto + nome + científico + lista de curiosidade.
//
// ==============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGame, SCREENS } from '../context/GameContext.jsx';
import { DecorativeFrame } from '../components/DecorativeFrame.jsx';
import { useAudio } from '../hooks/useAudio.js';
import { groupAnimalsByCategory } from '../data/animals.js';

// Ordem visual das categorias
const CATEGORY_ORDER = ['Mamífero', 'Ave', 'Réptil', 'Anfíbio'];
const CATEGORY_LABELS = {
  'Mamífero': 'Mamíferos',
  'Ave': 'Aves',
  'Réptil': 'Répteis',
  'Anfíbio': 'Anfíbios',
};

const AnimalFiche = ({ animal, index }) => {
  const [imgError, setImgError] = useState(false);
  const { playAnimal } = useAudio();

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      className="paper-card editorial-border rounded-md p-5 md:p-6 shadow-card flex flex-col"
    >
      {/* Foto em cima — proporção 4:3 fica bem em card vertical */}
      <div
        className="aspect-[4/3] w-full rounded-md overflow-hidden border-2 border-pantanal-coffee/15 mb-4"
        style={{ backgroundColor: `${animal.color}20` }}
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
          <div className="w-full h-full flex items-center justify-center text-7xl">
            {animal.emoji}
          </div>
        )}
      </div>

      {/* Cabeçalho do card */}
      <h3 className="font-display text-base md:text-lg text-pantanal-coffee mb-1 leading-tight">
        {animal.name}
      </h3>
      <p className="font-body text-pantanal-clay text-base md:text-lg italic mb-4">
        {animal.scientific}
      </p>

      {/* Lista de curiosidades — flex-1 ocupa espaço pra cards alinharem botões */}
      <div className="space-y-3 flex-1 mb-4">
        {animal.facts.map((fact, i) => (
          <div key={i} className="flex gap-3">
            <span
              className="font-pixel text-[10px] text-pantanal-clay flex-shrink-0 mt-1"
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <p className="font-body text-pantanal-coffee/90 text-base md:text-lg leading-relaxed">
              {fact}
            </p>
          </div>
        ))}
      </div>

      {/* Botão de "ouvir som" no rodapé do card */}
      <button
        onClick={() => playAnimal(animal)}
        className="w-full font-pixel text-[10px] uppercase tracking-[0.16em]
                   py-2.5 px-3 rounded-sm
                   bg-pantanal-coffee/85 text-pantanal-paper
                   hover:bg-pantanal-clay
                   transition-colors duration-200
                   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pantanal-clay"
        aria-label={`Ouvir som da ${animal.name}`}
      >
        ▶ Ouvir som!
      </button>
    </motion.article>
  );
};

export const CuriositiesScreen = () => {
  const { setScreen } = useGame();
  const { playSfx } = useAudio();
  const groups = groupAnimalsByCategory();

  const goBack = () => {
    playSfx('click');
    setScreen(SCREENS.MENU);
  };

  return (
    <div className="min-h-screen px-4 md:px-8 py-10 md:py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto"
      >
        {/* Voltar */}
        <button
          onClick={goBack}
          className="font-pixel text-[10px] uppercase tracking-[0.2em] text-pantanal-sand/70 hover:text-pantanal-ochre mb-8 transition-colors"
        >
          ← Voltar
        </button>

        {/* Cabeçalho */}
        <p className="label-eyebrow mb-3">Catálogo da fauna</p>
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-pantanal-paper mb-3 leading-tight">
          Hall das Curiosidades
        </h2>
        <DecorativeFrame className="w-32 h-6 text-pantanal-ochre mb-6" />
        <p className="font-body text-pantanal-sand/85 text-lg md:text-xl mb-12 max-w-2xl leading-relaxed">
          Veja curiosidades de algumas espécies que habitam o Pantanal.
          Toque no botão para escutar o som
          de cada animal.
        </p>

        {/* Categorias */}
        {CATEGORY_ORDER.map((cat) => {
          const animals = groups[cat];
          if (!animals || animals.length === 0) return null;

          return (
            <section key={cat} className="mb-12">
              <h3 className="font-pixel text-sm md:text-base text-pantanal-ochre uppercase tracking-[0.2em] mb-1">
                {CATEGORY_LABELS[cat] || cat}
              </h3>
              <p className="font-body text-pantanal-sand/60 text-base mb-5">
                {animals.length} {animals.length === 1 ? 'espécie' : 'espécies'}
              </p>

              {/* Grid de cards: 1 coluna mobile, 2 em md, 2 em lg, 3 em xl */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
                {animals.map((animal, i) => (
                  <AnimalFiche key={animal.id} animal={animal} index={i} />
                ))}
              </div>
            </section>
          );
        })}
      </motion.div>
    </div>
  );
};
