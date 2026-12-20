import { mkdirSync, writeFileSync } from 'fs';
// The forgotten-birthday excuse, delivered with confidence.
// The joke: reframing forgetfulness as a generous gift —
// one extra day of being younger — then blaming the
// calendar check for ruining the present.
// Final revision: straight face held from opener to calendar.
const opener = "I didn't forget your birthday;";
const middle = ' I was giving you one extra day of being younger,';
const closer = ' and it was working until you checked the calendar.';
const parts = [opener, middle, closer];
const line = parts.join('');
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
