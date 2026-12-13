/* Line icon set (24px grid, stroke = currentColor). Original drawings. */
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' };

const paths = {
  whatsapp: (
    <>
      <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.5-4.3A8.5 8.5 0 1 1 20.5 11.6Z" />
      <path d="M9 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.7 1.2 1.6 2 2.8 2.6.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .6-.3 1.3-.9 1.6-.6.3-1.5.4-2.9-.2-2.1-.9-3.6-2.8-4-3.6-.6-1-.8-2.3-.5-3.3Z" />
    </>
  ),
  phone: <path d="M5 4h3.2l1.6 4-2 1.3a10.5 10.5 0 0 0 4.9 4.9l1.3-2 4 1.6V17a2 2 0 0 1-2 2A14 14 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
      <path d="M8 10.5V16M8 7.8v.1M11.5 16v-3.2c0-1.4.9-2.3 2-2.3s2 .8 2 2.3V16M11.5 10.5V16" />
    </>
  ),
  facebook: <path d="M14.5 8.5h2V5h-2.3A3.7 3.7 0 0 0 10.5 8.7V11H8.5v3.4h2V21h3.4v-6.6h2.3l.4-3.4h-2.7V9.3c0-.5.3-.8.6-.8Z" />,
  x: <path d="M4 4l16 16M20 4 4 20" />,
  youtube: (
    <>
      <rect x="2.8" y="6" width="18.4" height="12.5" rx="3.5" />
      <path d="m10.3 9.6 4.4 2.6-4.4 2.6Z" fill="currentColor" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  close: <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" />,
  menu: <path d="M3.5 7h17M3.5 12h17M9.5 17h11" />,
  chevDown: <path d="m6.5 9.5 5.5 5 5.5-5" />,
  chevLeft: <path d="m14.5 6-6 6 6 6" />,
  chevRight: <path d="m9.5 6 6 6-6 6" />,
  arrowRight: <path d="M4 12h15.5M14 6.5l5.5 5.5-5.5 5.5" />,
  arrowUpRight: <path d="M7 17 17 7M8.5 7H17v8.5" />,
  download: <path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  play: <path d="m9 7 8 5-8 5Z" />,
  wave: <path d="M2.5 9.5c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 3-1.5M2.5 14.5c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 3-1.5" />,
  mountain: <path d="M2.5 19 9 8.5l3.5 5.5 2.5-3.5 6.5 8.5ZM7.2 11.5 9 12.6l1.6-1.4" />,
  layout: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="1" />
      <path d="M3.5 11h8M11.5 3.5V15M11.5 15h9M15 11h5.5" />
    </>
  ),
  expand: <path d="M9 3.5H3.5V9M15 3.5h5.5V9M9 20.5H3.5V15M15 20.5h5.5V15M3.8 3.8l6 6M20.2 3.8l-6 6M3.8 20.2l6-6M20.2 20.2l-6-6" />,
  air: (
    <>
      <rect x="3" y="4.5" width="18" height="7" rx="1.5" />
      <path d="M6 9h12M7.5 15c0 1.5-1 2-1 3.5M12 15v4.5M16.5 15c0 1.5 1 2 1 3.5" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8Z" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="6" r="2" />
      <path d="M8 18h7.5a3 3 0 0 0 0-6h-7a3 3 0 0 1 0-6H16" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5 5 6v5.5c0 4.3 3 7.6 7 9 4-1.4 7-4.7 7-9V6Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  tree: (
    <>
      <path d="M12 21v-6M8.5 14.5h7a4 4 0 0 0 .8-7.9 4.3 4.3 0 0 0-8.6 0 4 4 0 0 0 .8 7.9Z" />
      <path d="M12 15l-2.5-2.5M12 13l2-2" />
    </>
  ),
  leaf: <path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19l7-7" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </>
  ),
  lift: (
    <>
      <rect x="4.5" y="3.5" width="15" height="17" rx="1" />
      <path d="M12 3.5v17M8.3 9.5 7 11h2.6ZM15.7 13 17 11.5h-2.6Z" />
    </>
  ),
  car: (
    <>
      <path d="M4 15.5V12l1.8-4.5h12.4L20 12v3.5Z" />
      <circle cx="7.5" cy="16.5" r="1.6" />
      <circle cx="16.5" cy="16.5" r="1.6" />
      <path d="M4 12h16" />
    </>
  ),
  bolt: <path d="M13 3 5.5 13.5H12L11 21l7.5-10.5H12Z" />,
  drop: <path d="M12 3.5S6 10 6 14a6 6 0 0 0 12 0c0-4-6-10.5-6-10.5Z" />,
  home: <path d="M4 11 12 4.5l8 6.5M6 9.5V20h12V9.5M10 20v-5.5h4V20" />,
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.8" />
      <path d="M4.5 20c.8-3.8 3.8-5.8 7.5-5.8s6.7 2 7.5 5.8" />
    </>
  ),
};

export default function Icon({ name, size = 20, className = '', strokeWidth, title }) {
  const p = paths[name];
  if (!p) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      {...base}
      strokeWidth={strokeWidth ?? base.strokeWidth}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
    >
      {title ? <title>{title}</title> : null}
      {p}
    </svg>
  );
}
