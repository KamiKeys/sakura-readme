export const SPEEDS = {
  zen: 1.35,
  soft: 1.0,
  wind: 0.65,
};

export const THEMES = {
  dark: {
    branch: '#64748b',
    branchOpacity: 0.72,
    twigOpacity: 0.6,
  },
  light: {
    branch: '#334155',
    branchOpacity: 0.78,
    twigOpacity: 0.65,
  },
};

export const PETAL_SETS = {
  sakura: {
    gradients: `
      <linearGradient id="pm" x1="0%" y1="100%" x2="15%" y2="0%">
        <stop offset="0%" stop-color="#f472b6"/>
        <stop offset="48%" stop-color="#fbcfe8"/>
        <stop offset="100%" stop-color="#fff5f8"/>
      </linearGradient>
      <linearGradient id="ps" x1="0%" y1="100%" x2="20%" y2="0%">
        <stop offset="0%" stop-color="#f9a8d4"/>
        <stop offset="60%" stop-color="#fce7f3"/>
        <stop offset="100%" stop-color="#ffffff"/>
      </linearGradient>`,
    shapes: `
      <g id="p-a">
        <path d="M0,7.2 C-2.6,4.6 -3.5,0.6 -2.4,-4.2 C-1.9,-6.2 -0.9,-7.2 -0.1,-6.8 L0.15,-5.2 L0.65,-6.9 C1.6,-7.1 2.5,-5.8 2.8,-3.7 C3.3,0.9 2.2,4.8 0,7.2 Z" fill="url(#pm)"/>
        <path d="M0,5.8 Q0.15,0.8 0.05,-4.1" stroke="#ec4899" stroke-width="0.28" opacity="0.28" fill="none"/>
      </g>
      <g id="p-b">
        <path d="M-0.6,6.8 C-2.8,3.9 -3.0,-0.7 -1.2,-5.4 C-0.6,-6.7 0.1,-7.0 0.5,-6.2 L0.65,-5.0 L1.2,-6.1 C2.0,-5.4 2.4,-2.9 2.0,0.9 C1.7,4.1 0.5,6.0 -0.6,6.8 Z" fill="url(#ps)"/>
      </g>
      <g id="p-c">
        <path d="M0,6.0 C-1.6,3.2 -1.9,-1.0 -0.8,-5.1 C-0.3,-6.1 0.3,-5.8 0.2,-4.7 L0.8,-5.6 C1.5,-4.8 1.7,-1.3 1.2,2.5 C0.85,4.6 0.35,5.5 0,6.0 Z" fill="url(#pm)"/>
      </g>
      <g id="blossom">
        <g transform="rotate(0) translate(0,-5.5) scale(0.72)"><use href="#p-a"/></g>
        <g transform="rotate(72) translate(0,-5.5) scale(0.72)"><use href="#p-a"/></g>
        <g transform="rotate(144) translate(0,-5.5) scale(0.72)"><use href="#p-a"/></g>
        <g transform="rotate(216) translate(0,-5.5) scale(0.72)"><use href="#p-a"/></g>
        <g transform="rotate(288) translate(0,-5.5) scale(0.72)"><use href="#p-a"/></g>
        <circle cx="0" cy="0" r="1.7" fill="#be185d" opacity="0.65"/>
        <circle cx="0" cy="-2.5" r="0.55" fill="#fef08a"/>
        <circle cx="2.3" cy="-0.8" r="0.55" fill="#fef08a"/>
        <circle cx="1.4" cy="2" r="0.55" fill="#fef08a"/>
        <circle cx="-1.4" cy="2" r="0.55" fill="#fef08a"/>
        <circle cx="-2.3" cy="-0.8" r="0.55" fill="#fef08a"/>
      </g>`,
    branchFlowers: `
      <use href="#blossom" transform="translate(152,26) scale(0.92)"/>
      <use href="#blossom" transform="translate(110,42) scale(0.82) rotate(22)"/>
      <use href="#blossom" transform="translate(101,76) scale(0.75) rotate(-18)"/>
      <use href="#blossom" transform="translate(56,25) scale(0.68) rotate(35)"/>
      <use href="#blossom" transform="translate(34,62) scale(0.72) rotate(-12)"/>
      <ellipse cx="126" cy="56" rx="2.3" ry="3.8" transform="rotate(28 126 56)" fill="#f472b6" opacity="0.85"/>
      <ellipse cx="76" cy="49" rx="2.0" ry="3.3" transform="rotate(-35 76 49)" fill="#f9a8d4" opacity="0.85"/>`,
  },
};

export const PARTICLES = [
  { layer: 0, x: 54, y: 12, dur: 27, del: -4, sdur: 9.8, sdel: -1.2, sway: 'a', shape: 'p-c', scale: 0.54 },
  { layer: 0, x: 128, y: 8, dur: 29, del: -15, sdur: 10.6, sdel: -4.1, sway: 'b', shape: 'p-b', scale: 0.52 },
  { layer: 0, x: 92, y: 16, dur: 25, del: -21, sdur: 9.0, sdel: -2.3, sway: 'a', shape: 'p-c', scale: 0.5 },
  { layer: 0, x: 158, y: 14, dur: 28, del: -9, sdur: 11.2, sdel: -5.4, sway: 'b', shape: 'p-b', scale: 0.55 },
  { layer: 0, x: 72, y: 20, dur: 26, del: -17, sdur: 10.0, sdel: -3.0, sway: 'b', shape: 'p-c', scale: 0.52 },

  { layer: 1, x: 148, y: 28, dur: 19, del: -2.4, sdur: 8.0, sdel: -1.0, sway: 'a', shape: 'p-a', scale: 0.82 },
  { layer: 1, x: 102, y: 44, dur: 21, del: -10.2, sdur: 8.8, sdel: -3.1, sway: 'b', shape: 'p-b', scale: 0.78 },
  { layer: 1, x: 66, y: 34, dur: 18.5, del: -15.4, sdur: 7.4, sdel: -2.0, sway: 'a', shape: 'p-a', scale: 0.74 },
  { layer: 1, x: 132, y: 52, dur: 22.5, del: -6.1, sdur: 9.4, sdel: -4.2, sway: 'b', shape: 'p-c', scale: 0.84 },
  { layer: 1, x: 46, y: 58, dur: 20, del: -12.8, sdur: 8.2, sdel: -1.6, sway: 'a', shape: 'p-b', scale: 0.72 },
  { layer: 1, x: 164, y: 32, dur: 23, del: -18.5, sdur: 8.6, sdel: -2.6, sway: 'b', shape: 'p-a', scale: 0.76 },
  { layer: 1, x: 86, y: 40, dur: 20.5, del: -7.9, sdur: 7.9, sdel: -3.8, sway: 'a', shape: 'p-b', scale: 0.75 },

  { layer: 2, x: 114, y: 36, dur: 16.5, del: -6.8, sdur: 7.0, sdel: -0.6, sway: 'a', shape: 'p-a', scale: 0.94 },
  { layer: 2, x: 78, y: 48, dur: 17.5, del: -13.6, sdur: 7.6, sdel: -3.2, sway: 'b', shape: 'p-b', scale: 0.9 },
  { layer: 2, x: 142, y: 42, dur: 16, del: -1.5, sdur: 7.2, sdel: -2.1, sway: 'a', shape: 'p-a', scale: 0.88 },
];

export const LAYER_OPACITY = [0.34, 0.84, 0.95];
