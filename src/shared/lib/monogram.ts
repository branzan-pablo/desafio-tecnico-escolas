// Turns a school name into a stable "placa" identity: short initials plus a
// color picked deterministically from the name, so the same school always looks
// the same across the list and the detail header.

// School-type acronyms that carry no identity on their own. When a name starts
// with one and has other words, we skip it so "EMEF Anísio Teixeira" reads as
// "AT" rather than "EA".
const TYPE_PREFIXES = new Set([
  'emef',
  'emei',
  'eeef',
  'eef',
  'ee',
  'em',
  'ei',
  'ce',
  'ceu',
  'escola',
  'colegio',
  'instituto',
]);

// A muted, saturated palette that harmonizes with the chalkboard-green brand.
// Every color is dark enough to carry white initials in light and dark mode.
const PLATE_COLORS = [
  '#0F5E4A',
  '#2A6F97',
  '#9C5A2E',
  '#6D4C91',
  '#B5462A',
  '#3F7A55',
  '#1F6E7B',
  '#8A4B6B',
];

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}

export function monogramInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0];
  if (!first) return '?';

  const rest = words.length > 1 && TYPE_PREFIXES.has(normalize(first)) ? words.slice(1) : words;
  const source = rest.length > 0 ? rest : words;

  const [a, b] = source;
  if (!b) {
    return (a ?? '?').slice(0, 2).toUpperCase();
  }
  return ((a?.[0] ?? '') + (b[0] ?? '')).toUpperCase();
}

export function monogramColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return PLATE_COLORS[hash % PLATE_COLORS.length] ?? PLATE_COLORS[0]!;
}
