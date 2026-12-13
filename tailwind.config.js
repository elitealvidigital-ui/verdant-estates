/** Design tokens — measured from the reference via Playwright where possible, spec [EST] otherwise. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#0B2B1E', // header (solid) — spec
        deep: '#011F14', // dark bands / page bg — measured
        night: '#062016', // insights band — spec
        band: '#072318', // triptych band — spec
        emerald: '#01472E', // primary buttons, rail, headings ink — measured
        footer: '#072E1E', // footer — spec
        sage: '#3F6A5D', // statement band — spec
        cream: '#F4EEDF', // light surfaces — measured
        ivory: '#F5EFE1', // text on dark — measured
        beige: '#E9E2CF', // inactive tabs — measured
        ink: '#0D1611', // dark text — measured
        body: '#3A3D3B', // body copy — spec
        taupe: '#7B7566', // eyebrows / meta — spec
        hair: '#DCD5C6', // light hairlines — spec
        gold: '#E2A724', // accent — measured
        goldsoft: '#C8A85B', // muted gold — spec
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', '"Times New Roman"', 'serif'],
        script: ['"Pinyon Script"', '"Cormorant Garamond"', 'cursive'],
        sans: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: { container: '1280px', wide: '1400px' },
      letterSpacing: { eyebrow: '0.16em', wide2: '0.25em' },
      boxShadow: {
        panel: '0 10px 28px rgba(0,0,0,0.35)',
        rail: '-2px 0 12px rgba(0,0,0,0.2)',
      },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
