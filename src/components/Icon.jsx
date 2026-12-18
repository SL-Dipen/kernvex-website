const P = {
  chart: 'M4 20V10m6 10V4m6 16v-7m4 7H2',
  cad: 'M4 4h16v12H4zM2 20h20M9 9l3 3 4-4',
  plan: 'M4 5h16M4 12h10M4 19h16M18 10l2 2-2 2',
  gear: 'M10.3 3h3.4l.5 2.4 1.7.7 2-1.4 2.4 2.4-1.4 2 .7 1.7 2.4.5v3.4l-2.4.5-.7 1.7 1.4 2-2.4 2.4-2-1.4-1.7.7-.5 2.4h-3.4l-.5-2.4-1.7-.7-2 1.4-2.4-2.4 1.4-2-.7-1.7-2.4-.5v-3.4l2.4-.5.7-1.7-1.4-2 2.4-2.4 2 1.4 1.7-.7zM12 9a3 3 0 100 6 3 3 0 000-6z',
  wind: 'M12 12V22M12 12l-1-9 3 7zM12 12l8 4-8-1zM12 12l-8 5 7-4',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  spindle: 'M12 2v8m-3 0h6l-1 5h-4zM12 15v3M6 22h12',
  laser: 'M12 2v9m-3 0h6l-2 4h-2zM4 20l3-2 2 2 3-3 2 3 2-2 3 2',
  sheet: 'M3 17l6-3 12 4M3 7l6-3 12 4M9 4v10',
  roll: 'M5 7a2 2 0 100 .01M12 7a2 2 0 100 .01M19 7a2 2 0 100 .01M3 17h18',
  tube: 'M4 6h5a4 4 0 014 4v8h7',
  cast: 'M4 20h16M6 20v-7l6-8 6 8v7M10 20v-4h4v4',
  mould: 'M4 6h16v5H4zM4 13h16v5H4zM12 11v2',
  spray: 'M3 12h6l2-3v6l-2-3M14 9l5-2M14 12h6M14 15l5 2',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5',
  chip: 'M7 7h10v10H7zM10 3v4m4-4v4m-4 10v4m4-4v4M3 10h4m-4 4h4m10-4h4m-4 4h4',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  magnet: 'M5 3v8a7 7 0 0014 0V3h-4v8a3 3 0 01-6 0V3zM5 7h4m6 0h4',
  wrench: 'M14 6a4 4 0 005 5l-9 9a2 2 0 01-3-3l9-9a4 4 0 00-2-2z',
  weld: 'M4 20l6-6M10 14l3-3 4 4-3 3zM15 3v3M20 6l-2 2M10 4l2 2',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  upload: 'M12 16V4m-5 5l5-5 5 5M4 20h16',
  file: 'M7 3h7l5 5v13H7zM14 3v5h5',
  mail: 'M3 6h18v12H3zM3 7l9 7 9-7',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',
  pin: 'M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zM12 7.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  ruler: 'M3 16L16 3l5 5L8 21zM7 12l2 2m1-5l2 2m1-5l2 2',
  download: 'M12 4v12m-5-5l5 5 5-5M4 20h16',
  briefcase: 'M3 8h18v12H3zM9 8V5h6v3M3 13h18',
  chevron: 'M6 9l6 6 6-6',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v4m8-4v4',
};

export default function Icon({ name, size = 22, stroke = 1.7, className = '' }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={P[name] || P.gear} />
    </svg>
  );
}
