/* Schematic floor plan drawing (illustrative only). */
const LAYOUTS = {
  ground: [
    { x: 0, y: 0, w: 46, h: 40, label: 'Living' },
    { x: 46, y: 0, w: 30, h: 40, label: 'Dining' },
    { x: 76, y: 0, w: 24, h: 26, label: 'Kitchen' },
    { x: 76, y: 26, w: 24, h: 14, label: 'Utility' },
    { x: 0, y: 40, w: 30, h: 34, label: 'Bedroom 1' },
    { x: 30, y: 40, w: 16, h: 18, label: 'Bath' },
    { x: 30, y: 58, w: 16, h: 16, label: 'Lift' },
    { x: 46, y: 40, w: 28, h: 34, label: 'Foyer' },
    { x: 74, y: 40, w: 26, h: 34, label: 'Bedroom 2' },
  ],
  typical: [
    { x: 0, y: 0, w: 38, h: 36, label: 'Master Suite' },
    { x: 38, y: 0, w: 16, h: 18, label: 'Walk-in' },
    { x: 38, y: 18, w: 16, h: 18, label: 'Bath' },
    { x: 54, y: 0, w: 46, h: 36, label: 'Family Lounge' },
    { x: 0, y: 36, w: 30, h: 38, label: 'Bedroom 3' },
    { x: 30, y: 36, w: 24, h: 18, label: 'Study' },
    { x: 30, y: 54, w: 24, h: 20, label: 'Lift / Stair' },
    { x: 54, y: 36, w: 46, h: 38, label: 'Bedroom 4' },
  ],
  terrace: [
    { x: 0, y: 0, w: 60, h: 46, label: 'Terrace Garden' },
    { x: 60, y: 0, w: 40, h: 28, label: 'Outdoor Kitchen' },
    { x: 60, y: 28, w: 40, h: 18, label: 'Pergola' },
    { x: 0, y: 46, w: 36, h: 28, label: 'Lounge Deck' },
    { x: 36, y: 46, w: 24, h: 28, label: 'Stair Core' },
    { x: 60, y: 46, w: 40, h: 28, label: 'Plant Room' },
  ],
};

export default function FloorPlan({ level = 'ground', className = '' }) {
  const rooms = LAYOUTS[level] || LAYOUTS.ground;
  const S = 7.4;
  const pad = 20;
  return (
    <svg viewBox={`0 0 ${100 * S + pad * 2} ${74 * S + pad * 2}`} className={className} role="img" aria-label={`${level} floor plan (illustrative)`}>
      <rect x={pad} y={pad} width={100 * S} height={74 * S} fill="#FBF8F1" stroke="#01472E" strokeWidth="5" />
      {rooms.map((r) => (
        <g key={r.label}>
          <rect x={pad + r.x * S} y={pad + r.y * S} width={r.w * S} height={r.h * S} fill={r.label.includes('Terrace') || r.label.includes('Deck') ? '#EEF0E4' : 'none'} stroke="#01472E" strokeWidth="2" />
          <path
            d={`M${pad + r.x * S + 12} ${pad + (r.y + r.h) * S} a${Math.min(32, r.w * S * 0.3)} ${Math.min(32, r.w * S * 0.3)} 0 0 1 ${Math.min(32, r.w * S * 0.3)} -${Math.min(32, r.w * S * 0.3)}`}
            fill="none"
            stroke="#C8A85B"
            strokeWidth="1.2"
          />
          <text x={pad + (r.x + r.w / 2) * S} y={pad + (r.y + r.h / 2) * S} textAnchor="middle" dominantBaseline="middle" fontFamily="Montserrat, sans-serif" fontSize="12" letterSpacing="1.5" fill="#3A3D3B">
            {r.label.toUpperCase()}
          </text>
        </g>
      ))}
      <g transform={`translate(${100 * S + pad - 30}, ${74 * S + pad - 30})`} fill="none" stroke="#01472E" strokeWidth="1.4">
        <circle r="16" />
        <path d="M0 -12 L5 4 L0 0 L-5 4 Z" fill="#01472E" />
      </g>
    </svg>
  );
}
