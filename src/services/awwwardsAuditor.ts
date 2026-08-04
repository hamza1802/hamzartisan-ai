import type { LandingPageConfig, DesignVibe } from '../types/landingPage';

export interface AwwwardsScoreBreakdown {
  design: number;      // 0 - 10
  usability: number;   // 0 - 10
  creativity: number;  // 0 - 10
  content: number;     // 0 - 10
  developer: number;   // 0 - 10
  overall: number;     // average of above
}

export interface AwwwardsBadge {
  type: 'site_of_the_day' | 'developer' | 'honorable_mention' | 'nominee';
  title: string;
  color: string;
}

export interface AwwwardsAuditResult {
  scores: AwwwardsScoreBreakdown;
  badge: AwwwardsBadge;
  strengths: string[];
  recommendations: string[];
}

export function calculateAwwwardsScore(config: LandingPageConfig): AwwwardsAuditResult {
  let design = 8.5;
  let usability = 8.8;
  let creativity = 8.2;
  let content = 8.6;
  let developer = 9.0;

  const strengths: string[] = [];
  const recommendations: string[] = [];

  // Evaluate Sections Density & Diversity
  const visibleSections = config.sections.filter((s) => s.visible);
  if (visibleSections.length >= 6) {
    design += 0.4;
    content += 0.5;
    strengths.push('Comprehensive editorial story structure with 6+ rich sections.');
  } else {
    recommendations.push('Add more architectural sections (e.g. Gallery, Stats, Pricing) to deepen story telling.');
  }

  // Check section types
  const hasGallery = visibleSections.some((s) => s.type === 'gallery');
  if (hasGallery) {
    creativity += 0.5;
    strengths.push('Dynamic artistic gallery marquee present.');
  } else {
    recommendations.push('Include a Gallery Showcase section for visual depth.');
  }

  // Check Micro-effects & Parallax
  if (config.effects.enableCustomCursor) {
    developer += 0.3;
    creativity += 0.3;
    strengths.push('Magnetic custom liquid cursor follower enabled.');
  } else {
    recommendations.push('Enable custom magnetic liquid cursor in FX settings.');
  }

  if (config.effects.enableParallax) {
    developer += 0.3;
    usability += 0.3;
    creativity += 0.3;
    strengths.push('Dynamic parallax depth layers active.');
  }

  if (config.effects.bgGradient) {
    design += 0.2;
  }

  if (config.effects.grainIntensity > 0) {
    design += 0.3;
    strengths.push('Tactile film grain texture applied.');
  }

  if (config.effects.glassmorphismLevel === 'heavy' || config.effects.glassmorphismLevel === 'ultra') {
    design += 0.4;
    creativity += 0.3;
    strengths.push('High-end frosted glassmorphism backdrop active.');
  }

  // Font pairing score
  if (['playfair-inter', 'syne-jakarta', 'cormorant-outfit', 'italiana-sans'].includes(config.fontPairing)) {
    design += 0.3;
    content += 0.3;
    strengths.push(`Curated editorial font pairing (${config.fontPairing}).`);
  }

  // Clamp ratings to max 10.0
  design = Math.min(10, Math.round(design * 10) / 10);
  usability = Math.min(10, Math.round(usability * 10) / 10);
  creativity = Math.min(10, Math.round(creativity * 10) / 10);
  content = Math.min(10, Math.round(content * 10) / 10);
  developer = Math.min(10, Math.round(developer * 10) / 10);

  const overall = Math.round(((design + usability + creativity + content + developer) / 5) * 10) / 10;

  // Determine Badge
  let badge: AwwwardsBadge;
  if (overall >= 9.5) {
    badge = {
      type: 'site_of_the_day',
      title: 'SITE OF THE DAY (SOTD)',
      color: '#e6c894',
    };
  } else if (overall >= 9.0) {
    badge = {
      type: 'developer',
      title: 'DEVELOPER AWARD WINNER',
      color: '#a78bfa',
    };
  } else if (overall >= 8.2) {
    badge = {
      type: 'honorable_mention',
      title: 'HONORABLE MENTION',
      color: '#38bdf8',
    };
  } else {
    badge = {
      type: 'nominee',
      title: 'AWWWARDS OFFICIAL NOMINEE',
      color: '#a1a1aa',
    };
  }

  return {
    scores: {
      design,
      usability,
      creativity,
      content,
      developer,
      overall,
    },
    badge,
    strengths,
    recommendations,
  };
}

export function optimizeConfigForAwwwards(config: LandingPageConfig): LandingPageConfig {
  const cloned = structuredClone(config);

  cloned.effects = {
    ...cloned.effects,
    enableCustomCursor: true,
    enableParallax: true,
    grainIntensity: 28,
    glassmorphismLevel: 'ultra',
    bgGradient: true,
  };

  cloned.fontPairing = 'syne-jakarta';

  // Ensure all core sections exist and are visible
  const existingTypes = new Set(cloned.sections.map((s) => s.type));
  if (!existingTypes.has('gallery')) {
    cloned.sections.push({
      id: `gallery-${Date.now()}`,
      type: 'gallery',
      visible: true,
      badge: 'Artistic Monograph',
      title: 'Curated Visual Artifacts & Monoliths',
      subtitle: 'A gallery of featured compositions created within our atelier.',
      layoutStyle: 'marquee',
      items: [
        {
          id: 'gl-opt-1',
          title: `${cloned.title.split(' ')[0]} Masterwork I`,
          subtitle: 'Spatial Monolith Framing',
          description: 'Monolithic geometry paired with ambient warm chiaroscuro.',
          image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
          tag: 'Awwwards Winner',
        },
      ],
    });
  }

  if (!existingTypes.has('testimonials')) {
    cloned.sections.push({
      id: `testimonials-${Date.now()}`,
      type: 'testimonials',
      visible: true,
      badge: 'Artisan Endorsements',
      title: 'Perspectives from Industry Pioneers',
      subtitle: 'Reflections from founders and design leaders worldwide.',
      layoutStyle: 'editorial',
      items: [
        {
          id: 'tm-opt-1',
          title: 'Julian Vance',
          subtitle: 'Design Lead',
          description: 'Visually stunning work.',
        },
      ],
    });
  }

  cloned.sections = cloned.sections.map((s) => ({ ...s, visible: true }));
  return cloned;
}

export function enhancePromptWithArtistry(userPrompt: string, vibe: DesignVibe): string {
  const vibeModifiers: Record<DesignVibe, string> = {
    'haute-noir': 'with luxury chiaroscuro lighting, editorial serif typography, gold foil accents, and monolithic spatial framing.',
    'cyber-surrealist': 'featuring iridescent glassmorphism, holographic neon accents, generative mesh animation, and ethereal dark ambient aesthetic.',
    'kinfolk-minimal': 'with earthy paper grain, natural botanical geometry, warm organic tones, and peaceful asymmetric whitespace.',
    'swiss-grid': 'with ultra-bold asymmetric grid alignment, vivid red accents, raw typographic hierarchy, and structural precision.',
    'organic-botanical': 'featuring deep emerald glass, warm champagne typography, curved organic card edges, and lush bio-cellular accents.',
    'neon-cyberpunk': 'with glowing cyber grid lines, high contrast electric blue typography, dark obsidian panels, and futuristic telemetry.',
  };

  const modifier = vibeModifiers[vibe] || vibeModifiers['haute-noir'];
  return `An Awwwards-winning landing page for ${userPrompt}, crafted ${modifier} Designed for maximum artistic impact, fluid micro-interactions, and visual storytelling.`;
}
