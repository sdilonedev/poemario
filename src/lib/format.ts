import { SITE } from '../config';

export function formatDate(iso: string | null): string {
  if (!iso) return '';
  return new Intl.DateTimeFormat(SITE.locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: SITE.timeZone,
  }).format(new Date(iso));
}

export function formatShort(iso: string | null): string {
  if (!iso) return '';
  return new Intl.DateTimeFormat(SITE.locale, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: SITE.timeZone,
  })
    .format(new Date(iso))
    .replace(/\./g, '')
    .replace(' de ', ' ');
}

/** Divide un poema en estrofas (separadas por línea en blanco) y versos. */
export function toStanzas(body: string): string[][] {
  return body
    .replace(/\r\n?/g, '\n')
    .trim()
    .split(/\n[ \t]*\n+/)
    .map((s) => s.split('\n').map((l) => l.trimEnd()))
    .filter((s) => s.some((l) => l.trim() !== ''));
}

/** Primeros versos para la portada. */
export function excerpt(body: string, lines = 2): string {
  const first = toStanzas(body)[0] ?? [];
  const text = first.slice(0, lines).join(' / ');
  return first.length > lines ? text + '…' : text;
}
