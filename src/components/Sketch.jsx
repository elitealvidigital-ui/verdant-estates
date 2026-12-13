/* Original monochrome architectural elevation sketch: a four-level terraced
   residence framed by two trees, drawn as hand-weighted strokes. */
export default function Sketch({ className = '', stroke = '#20463a' }) {
  const slabs = [0, 1, 2, 3];
  return (
    <svg viewBox="0 0 800 520" className={className} fill="none" stroke={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g strokeWidth="1.3" opacity=".9">
        <path d="M40 470h720" />
        <path d="M60 476h680M90 482h620" opacity=".5" />
        {slabs.map((i) => {
          const y = 440 - i * 92;
          const inset = i * 10;
          return (
            <g key={i}>
              <path d={`M${190 + inset} ${y}h${430 - inset * 2}a9 9 0 0 1 0 18H${190 + inset}a9 9 0 0 1 0-18Z`} />
              <path d={`M${215 + inset} ${y - 72}v72M${600 - inset} ${y - 72}v72`} />
              {Array.from({ length: 9 }, (_, k) => (
                <path key={k} d={`M${240 + inset + k * ((340 - inset * 2) / 8)} ${y - 66}v62`} opacity=".55" />
              ))}
              <path d={`M${200 + inset} ${y - 20}h${410 - inset * 2}`} opacity=".7" />
              {Array.from({ length: 6 }, (_, k) => (
                <path key={`p${k}`} d={`M${230 + inset + k * 62} ${y - 2}c4-12 14-14 18-3 4-10 13-8 14 2`} opacity=".75" />
              ))}
            </g>
          );
        })}
        <path d="M232 72h356a8 8 0 0 1 0 16H232a8 8 0 0 1 0-16Z" />
        <path d="M250 72c6-18 22-20 30-4 8-14 22-12 26 2M420 72c6-16 20-18 28-4 8-12 22-10 26 4" opacity=".7" />
        <path d="M150 470V160M150 160a30 30 0 0 1 20-28" />
        {Array.from({ length: 7 }, (_, k) => (
          <path key={k} d={`M150 ${170 + k * 30}h${k % 2 ? -12 : 12}`} opacity=".6" />
        ))}
      </g>
      <g strokeWidth="1.2" opacity=".85">
        <path d="M95 470c2-60-4-120 2-170" />
        <path d="M97 300c-40-8-58-46-40-78 6-30 40-44 64-30 28-18 64 2 62 36 20 24 8 62-24 70-18 12-46 12-62 2Z" />
        <path d="M80 250c10 10 22 12 34 6M110 230c8 12 22 16 34 8" opacity=".6" />
        <path d="M705 470c-2-50 4-100 0-150" />
        <path d="M703 330c-30-2-52-30-42-58 0-28 30-46 54-36 24-16 58 0 58 30 18 22 4 56-26 62-14 10-30 10-44 2Z" />
        <path d="M690 290c10 8 22 10 32 4" opacity=".6" />
      </g>
      <g strokeWidth=".9" opacity=".45">
        <path d="M30 470c20-8 30-8 50 0M720 470c18-8 28-8 46 0M300 470c10-6 18-6 26 0M480 470c10-6 18-6 26 0" />
      </g>
    </svg>
  );
}
