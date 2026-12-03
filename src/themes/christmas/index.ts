import '@fontsource-variable/nunito';
import type { Theme } from '../types';
import cozy from '../cozy';
import Pointer from './Pointer.svelte';
import Decorations from './Decorations.svelte';

/** Christmas variant of „Tierfreunde“: same animals, now with Santa hats in the snow. */
const theme: Theme = {
  ...cozy,
  id: 'christmas',
  name: 'Tierweihnacht',
  order: 2,
  news: 1,
  tokens: {
    ...cozy.tokens,
    bg: '#dce8f4',
    accent: '#c8473d',
    border: '#dfe6ee',
    wheelRim: '#3f6b4f',
    wheelShadow: '0 14px 34px rgba(60, 80, 110, 0.22)',
    pegColor: '#ffd36e',
    centerBg: '#c8473d',
    backdrop: 'rgba(40, 55, 75, 0.45)',
  },
  segmentColors: ['#f4b4ae', '#bde0c6', '#ffe0a3', '#cde2f4', '#f8d0dc', '#d6ebc0'],
  Pointer,
  Decorations,
  // A brighter, bell-like tick.
  tick: { frequency: 1760, waveform: 'sine', volume: 0.22 },
};

export default theme;
