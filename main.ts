import { mkdirSync, writeFileSync } from 'fs';
// Revised: the excuse is generosity, reframed with a completely straight face.
const parts = [
  "I didn't forget your birthday; I was giving you one extra day ",
  'of being younger, and it was working until you checked the calendar.',
];
const line = parts.join('');
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
