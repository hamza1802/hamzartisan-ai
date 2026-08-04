import { describe, it, expect } from 'vitest';
import { calculateAwwwardsScore, optimizeConfigForAwwwards, enhancePromptWithArtistry } from '../services/awwwardsAuditor';
import { ARCHETYPES } from '../data/archetypes';

describe('awwwardsAuditor service', () => {
  const sampleConfig = ARCHETYPES[0].config;

  it('calculates realistic Awwwards scores and returns an audit result', () => {
    const result = calculateAwwwardsScore(sampleConfig);
    
    expect(result.scores.overall).toBeGreaterThanOrEqual(7.0);
    expect(result.scores.overall).toBeLessThanOrEqual(10.0);
    expect(result.badge).toBeDefined();
    expect(result.badge.title).toBeTruthy();
    expect(Array.isArray(result.strengths)).toBe(true);
    expect(Array.isArray(result.recommendations)).toBe(true);
  });

  it('optimizes config for 10/10 Awwwards standards', () => {
    const optimized = optimizeConfigForAwwwards(sampleConfig);
    const postAudit = calculateAwwwardsScore(optimized);

    expect(postAudit.scores.overall).toBeGreaterThanOrEqual(9.5);
    expect(optimized.effects.enableCustomCursor).toBe(true);
    expect(optimized.effects.enableParallax).toBe(true);
  });

  it('enhances plain prompts into artistic Awwwards directives', () => {
    const simplePrompt = 'luxury watch store';
    const enhanced = enhancePromptWithArtistry(simplePrompt, 'haute-noir');

    expect(enhanced).toContain(simplePrompt);
    expect(enhanced.length).toBeGreaterThan(simplePrompt.length);
    expect(enhanced.toLowerCase()).toMatch(/artistic|grid|typography|monolithic|chiaroscuro|sculptural/);
  });
});
