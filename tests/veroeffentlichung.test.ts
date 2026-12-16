import { describe, expect, it } from 'vitest';
import html from '../index.html?raw';
import robots from '../public/robots.txt?raw';
import lizenzen from '../public/lizenzen.txt?raw';

// Regeln aus CLAUDE.md, Abschnitt „Veröffentlichung, Impressum und Datenschutz“.

describe('Veröffentlichung', () => {
  it('index.html hat noindex', () => {
    expect(html).toMatch(/<meta name="robots" content="noindex, nofollow">/);
  });
  it('Impressum und Datenschutz sind fest in der Fußzeile verlinkt, ohne JavaScript', () => {
    const fuss = html.slice(html.indexOf('<footer'), html.indexOf('</footer>'));
    expect(fuss).toContain('href="https://svscoding.de/impressum/"');
    expect(fuss).toContain('href="https://svscoding.de/datenschutz/"');
    expect(fuss).toMatch(/Behörde/);
  });
  it('Lizenzen sind verlinkt und nennen alle mitgelieferten Schriften mit OFL', () => {
    const fuss = html.slice(html.indexOf('<footer'), html.indexOf('</footer>'));
    expect(fuss).toContain('href="./lizenzen.txt"');
    expect(lizenzen).toContain('MIT License');
    for (const schrift of ['IBM Plex Sans', 'IBM Plex Mono', 'Literata']) expect(lizenzen).toContain(schrift);
    expect(lizenzen).toContain('SIL OPEN FONT LICENSE Version 1.1');
  });
  it('robots.txt sperrt Suchmaschinen nicht aus, KI-Training schon', () => {
    expect(robots).toMatch(/User-agent: \*\s*\nAllow: \//);
    expect(robots).toMatch(/User-agent: GPTBot/);
  });
});
