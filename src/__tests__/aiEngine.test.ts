import { describe, it, expect } from 'vitest';
import { generateLandingPage } from '../services/aiEngine';

describe('aiEngine service', () => {
  it('generates a complete LandingPageConfig for a valid prompt', async () => {
    const config = await generateLandingPage({
      prompt: 'High end luxury architecture studio in Paris',
      brandName: 'Maison Noir',
      industry: 'architecture',
      vibe: 'haute-noir',
      fontPairing: 'playfair-inter',
      accentColor: '#e6c894',
    });

    expect(config.id).toBeTruthy();
    expect(config.title).toContain('Maison Noir');
    expect(config.vibe).toBe('haute-noir');
    expect(config.fontPairing).toBe('playfair-inter');
    expect(config.palette.accent).toBe('#e6c894');
    expect(config.sections.length).toBeGreaterThanOrEqual(5);

    // Hero section checks
    const hero = config.sections.find((s) => s.type === 'hero');
    expect(hero).toBeDefined();
    expect(hero?.title).toBeTruthy();
    expect(hero?.primaryCtaText).toBeTruthy();
  });

  it('falls back gracefully and extracts brand name if brandName is empty', async () => {
    const config = await generateLandingPage({
      prompt: 'Quantum Computing Lab for Next-Gen Cryptography',
      vibe: 'cyber-surrealist',
      fontPairing: 'syne-jakarta',
    });

    expect(config.title).toBeTruthy();
    expect(config.sections.length).toBeGreaterThan(0);
  });
});
