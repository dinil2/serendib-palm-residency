/**
 * Design System Tokens — Tropical Heritage Luxury
 * Mirrored in tailwind.config.js so JS/GSAP/R3F and Tailwind stay in sync.
 */
export const THEME = {
  colors: {
    ceylon: '#0F3D3E',
    ceylonDeep: '#0A2B2C',
    ceylonLight: '#175455',
    sand: '#F6EFE3',
    sandWarm: '#EFE6D5',
    gold: '#C8963E',
    goldLight: '#DFB365',
    cinnamon: '#B5532F',
    charcoal: '#1B1F1E',
    charcoalMuted: '#4A514F',
    mist: '#E8E1D2',
  },
  motion: {
    easeLuxury: 'power3.out',
    easeSmooth: 'power2.inOut',
    durationSlow: 1.2,
    durationMedium: 0.9,
    framerEase: [0.22, 1, 0.36, 1] as const,
  },
} as const;
