// ==============================================================
// DecorativeFrame.jsx
// Ornamento para a interface do jogo
// ==============================================================

export const DecorativeFrame = ({ className = '' }) => (
  <svg
    viewBox="0 0 200 30"
    className={className}
    aria-hidden="true"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <line x1="0" y1="15" x2="200" y2="15" stroke="currentColor" strokeWidth="0.6" opacity="0.4" />

    <g transform="translate(100, 15)">
      <circle r="2.5" fill="currentColor" opacity="0.9" />
      <path
        d="M -8 0 Q -4 -4, 0 0 Q 4 4, 8 0 Q 4 -4, 0 0 Q -4 4, -8 0"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="none"
        opacity="0.7"
      />
      <line x1="-14" y1="0" x2="-9" y2="0" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
      <line x1="9" y1="0" x2="14" y2="0" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
    </g>

    <circle cx="20" cy="15" r="1" fill="currentColor" opacity="0.4" />
    <circle cx="180" cy="15" r="1" fill="currentColor" opacity="0.4" />
  </svg>
);
