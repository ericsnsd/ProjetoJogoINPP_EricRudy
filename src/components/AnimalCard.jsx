// ==============================================================
// AnimalCard.jsx
// Carta de animal exibida na grade do jogo. Estados:
//   - idle: estado neutro
//   - playing: o jogo está reproduzindo o som DESTA carta 
//   - correct: usuário acertou 
//   - wrong: usuário errou 
//   - disabled: durante demo do jogo 
// ==============================================================

import { useState } from 'react';
import { motion } from 'framer-motion';

const STATE_STYLES = {
  idle: 'shadow-card hover:shadow-card-glow hover:-translate-y-1',
  playing: 'shadow-card-glow ring-4 ring-pantanal-ochre animate-pulse-glow',
  correct: 'shadow-card-correct ring-4 ring-pantanal-sage',
  wrong: 'shadow-card-wrong ring-4 ring-pantanal-sunset animate-shake',
  disabled: 'shadow-card opacity-70',
};

export const AnimalCard = ({ animal, state = 'idle', onClick, index = 0, showLabel = true }) => {
  const [imgError, setImgError] = useState(false);
  const isDisabled = state === 'disabled' || state === 'playing';

  return (
    <motion.button
      type="button"
      onClick={() => !isDisabled && onClick?.(animal)}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      whileTap={!isDisabled ? { scale: 0.96 } : {}}
      disabled={isDisabled}
      aria-label={`Carta do animal ${animal.name}${state === 'playing' ? ', tocando som' : ''}`}
      className={`
        relative aspect-[3/4] max-h-full max-w-full h-auto w-auto
        flex-shrink rounded-md overflow-hidden
        bg-pantanal-paper editorial-border
        transition-all duration-200 ease-out
        focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pantanal-ochre
        ${STATE_STYLES[state]}
        ${!isDisabled ? 'cursor-pointer' : 'cursor-default'}
      `}
      style={{ height: '100%' }}
    >
      {/* Imagem real ou fallback emoji */}
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-pantanal-parchment to-pantanal-sand">
        {!imgError ? (
          <img
            src={`${import.meta.env.BASE_URL}images/${animal.imageFile}`}
            alt={animal.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
            style={{ objectPosition: animal.focus || 'center' }}
          />
        ) : (
          <div
            className="flex items-center justify-center w-full h-full"
            style={{ backgroundColor: `${animal.color}15` }}
          >
            <span className="text-7xl md:text-8xl drop-shadow-lg" aria-hidden="true">
              {animal.emoji}
            </span>
          </div>
        )}
      </div>

      {/* Overlay nome do animal */}
      {showLabel && (
        <div className="absolute bottom-0 left-0 right-0 px-2 py-2 md:px-3 md:py-2.5
                        bg-gradient-to-t from-pantanal-ink/95 via-pantanal-ink/80 to-transparent">
          <p className="font-display text-pantanal-paper text-[9px] md:text-[10px] leading-tight">
            {animal.name}
          </p>
          <p className="font-pixel text-[7px] md:text-[8px] uppercase tracking-widest text-pantanal-ochre/90 mt-1.5">
            {animal.category}
          </p>
        </div>
      )}

      {/* Ondas sonoras animadas durante o estado "playing" */}
      {state === 'playing' && (
        <>
          <span className="sound-ring animate-sound-wave" />
          <span className="sound-ring animate-sound-wave" style={{ animationDelay: '0.3s' }} />
          <span className="sound-ring animate-sound-wave" style={{ animationDelay: '0.6s' }} />
        </>
      )}
    </motion.button>
  );
};
