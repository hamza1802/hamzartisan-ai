import type { LandingPageConfig, DesignVibe, FontPairing, ColorPalette, ApiConfig, SectionData } from '../types/landingPage';

export interface GeneratePromptParams {
  prompt: string;
  brandName?: string;
  industry?: string;
  vibe: DesignVibe;
  fontPairing: FontPairing;
  accentColor?: string;
  customApiKey?: ApiConfig;
}

const PALETTE_TEMPLATES: Record<DesignVibe, ColorPalette> = {
  'haute-noir': {
    primary: '#09090b',
    secondary: '#121118',
    accent: '#e6c894',
    accentSecondary: '#b89759',
    textPrimary: '#f4f0ea',
    textSecondary: '#a1a1aa',
    cardBg: '#181720',
    border: '#27272a'
  },
  'cyber-surrealist': {
    primary: '#050508',
    secondary: '#0c0a14',
    accent: '#a78bfa',
    accentSecondary: '#ec4899',
    textPrimary: '#f3f4f6',
    textSecondary: '#9ca3af',
    cardBg: '#13111f',
    border: '#27223b'
  },
  'kinfolk-minimal': {
    primary: '#0e0f12',
    secondary: '#181a20',
    accent: '#d4cfbd',
    accentSecondary: '#8a887a',
    textPrimary: '#f7f6f2',
    textSecondary: '#9e9c93',
    cardBg: '#1f2129',
    border: '#2c2f3b'
  },
  'swiss-grid': {
    primary: '#0a0a0a',
    secondary: '#141414',
    accent: '#ff3b30',
    accentSecondary: '#ff6b63',
    textPrimary: '#ffffff',
    textSecondary: '#8e8e93',
    cardBg: '#1c1c1e',
    border: '#2c2c2e'
  },
  'organic-botanical': {
    primary: '#090d0b',
    secondary: '#111714',
    accent: '#d4ceb8',
    accentSecondary: '#8a9a86',
    textPrimary: '#f6f5f0',
    textSecondary: '#9aa598',
    cardBg: '#161f1a',
    border: '#27352d'
  },
  'neon-cyberpunk': {
    primary: '#030712',
    secondary: '#0b0f19',
    accent: '#38bdf8',
    accentSecondary: '#818cf8',
    textPrimary: '#f8fafc',
    textSecondary: '#94a3b8',
    cardBg: '#1e293b',
    border: '#334155'
  }
};

const INDUSTRY_IMAGES: Record<string, string[]> = {
  tech: [
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop'
  ],
  architecture: [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop'
  ],
  agency: [
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop'
  ],
  fashion: [
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=800&auto=format&fit=crop'
  ],
  wellness: [
    'https://images.unsplash.com/photo-1608248597261-833258657b45?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=800&auto=format&fit=crop'
  ],
  general: [
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop'
  ]
};

export async function generateLandingPage(params: GeneratePromptParams): Promise<LandingPageConfig> {
  const { prompt, brandName, industry = 'tech', vibe, fontPairing, accentColor, customApiKey } = params;

  // If user provided an external API Key (Gemini, OpenAI, OpenRouter), attempt live API generation
  if (customApiKey && customApiKey.apiKey && customApiKey.apiKey.trim().length > 5) {
    try {
      const apiResult = await callExternalAiApi(customApiKey, params);
      if (apiResult) return apiResult;
    } catch (err) {
      console.warn('External AI API call failed, falling back to built-in Artisan Engine:', err);
    }
  }

  // Built-in High-Artisan Synthesis Engine
  await new Promise((resolve) => setTimeout(resolve, 800)); // Smooth natural feeling load state

  const cleanedBrandName = brandName && brandName.trim() ? brandName.trim() : extractBrandFromPrompt(prompt);
  const indKey = (industry.toLowerCase() in INDUSTRY_IMAGES) ? industry.toLowerCase() : 'general';
  const imgs = INDUSTRY_IMAGES[indKey] || INDUSTRY_IMAGES.general;

  const palette = { ...PALETTE_TEMPLATES[vibe] };
  if (accentColor) {
    palette.accent = accentColor;
  }

  const sections: SectionData[] = [
    {
      id: `hero-${Date.now()}`,
      type: 'hero',
      visible: true,
      badge: `Awwwards Featured Studio 2026`,
      title: synthesizeHeroTitle(prompt, cleanedBrandName),
      subtitle: synthesizeHeroSubtitle(prompt),
      description: `Elevating ${cleanedBrandName} through high-contrast typography, generative micro-interactions, and sculptural layout precision.`,
      primaryCtaText: `Explore ${cleanedBrandName}`,
      primaryCtaLink: '#explore',
      secondaryCtaText: 'View Studio Manifesto',
      secondaryCtaLink: '#manifesto',
      image: imgs[0],
      layoutStyle: vibe === 'haute-noir' ? 'editorial' : vibe === 'cyber-surrealist' ? 'split' : 'centered'
    },
    {
      id: `stats-${Date.now()}`,
      type: 'stats',
      visible: true,
      badge: 'Benchmark Telemetry',
      title: 'Quantifiable Architectural Impact',
      subtitle: 'Engineered for exceptional performance, durability, and user engagement.',
      layoutStyle: 'grid',
      items: [
        { id: 'st-1', title: 'Performance Index', statNumber: '99.9%', statLabel: 'Lighthouse Velocity Score' },
        { id: 'st-2', title: 'Global Delivery', statNumber: '42ms', statLabel: 'Edge Mesh Response Time' },
        { id: 'st-3', title: 'Client Satisfaction', statNumber: '100%', statLabel: 'Retained Partnership Metric' },
        { id: 'st-4', title: 'Design Accolades', statNumber: '14+', statLabel: 'International Honors' }
      ]
    },
    {
      id: `features-${Date.now()}`,
      type: 'features',
      visible: true,
      badge: 'Core Innovations',
      title: `The Architecture Behind ${cleanedBrandName}`,
      subtitle: 'Sculpting high-performance digital experiences inspired by leading Awwwards design standards.',
      layoutStyle: 'bento',
      items: [
        {
          id: 'ft-1',
          title: 'Dynamic Bezier Animation',
          subtitle: 'Fluid Motion Engineering',
          description: 'Subtle micro-interactions and GPU-accelerated spring dynamics that respond to user touch.',
          icon: 'Sparkles',
          image: imgs[1]
        },
        {
          id: 'ft-2',
          title: 'Sculptural Palette Systems',
          subtitle: 'Aesthetic Color Harmonizer',
          description: 'High contrast color theory engineered for legibility, accessibility, and visual warmth.',
          icon: 'Palette',
          image: imgs[2]
        },
        {
          id: 'ft-3',
          title: 'Zero-Latency Edge Infrastructure',
          subtitle: 'Global Edge Compute',
          description: 'Optimized static compilation with streaming dynamic hydration across 250+ global POP nodes.',
          icon: 'Zap'
        }
      ]
    },
    {
      id: `gallery-${Date.now()}`,
      type: 'gallery',
      visible: true,
      badge: 'Artistic Monograph',
      title: 'Curated Showcase & Visual Artifacts',
      subtitle: 'A gallery of featured compositions created within our atelier.',
      layoutStyle: 'marquee',
      items: [
        {
          id: 'gl-1',
          title: `${cleanedBrandName} Edition I`,
          subtitle: 'Architectural Spatial Framing',
          description: 'Monolithic geometry paired with warm ambient lighting.',
          image: imgs[0],
          tag: 'Featured 2026'
        },
        {
          id: 'gl-2',
          title: `${cleanedBrandName} Edition II`,
          subtitle: 'Kinetic Motion System',
          description: 'Subtle parallax canvas depth with fluid typography transitions.',
          image: imgs[1],
          tag: 'Commission'
        }
      ]
    },
    {
      id: `testimonials-${Date.now()}`,
      type: 'testimonials',
      visible: true,
      badge: 'Patron Endorsements',
      title: 'Perspectives from Industry Pioneers',
      subtitle: 'Reflections from founders and design leaders worldwide.',
      layoutStyle: 'editorial',
      items: [
        {
          id: 'tm-1',
          title: 'Julian Vance-Moreau',
          subtitle: 'Design Director at Atelier Digital',
          description: `Working with ${cleanedBrandName} redefined our benchmark for visual storytelling and web interaction. The design quality is unmatched.`,
          icon: 'Quote'
        },
        {
          id: 'tm-2',
          title: 'Dr. Elena Rostova',
          subtitle: 'Founder of Quantum Spatial',
          description: 'The typography choices and smooth reveal transitions feel less like a software application and more like a museum piece.',
          icon: 'Quote'
        }
      ]
    },
    {
      id: `pricing-${Date.now()}`,
      type: 'pricing',
      visible: true,
      badge: 'Partnership Tiers',
      title: 'Engaging Our Atelier',
      subtitle: 'Structured engagements tailored for ambitious brands and studios.',
      layoutStyle: 'grid',
      items: [
        {
          id: 'pr-1',
          title: 'Atelier Core',
          price: '$9,500',
          period: 'single release',
          description: 'Complete brand landing page architecture, custom typography matrix, responsive layouts & standalone code bundle.',
          ctaText: 'Select Atelier Core',
          ctaLink: '#contact'
        },
        {
          id: 'pr-2',
          title: 'Atelier Sovereign',
          price: '$24,000',
          period: 'full commission',
          description: 'Custom WebGL shaders, bespoke micro-interactions, full CMS integration, and dedicated design team oversight.',
          highlight: true,
          ctaText: 'Commission Sovereign Edition',
          ctaLink: '#contact'
        }
      ]
    },
    {
      id: `cta-${Date.now()}`,
      type: 'cta',
      visible: true,
      badge: 'Initiate Commission',
      title: `Bring ${cleanedBrandName} To Life Today`,
      subtitle: 'Transform your vision into an Awwwards-worthy landing page in minutes.',
      primaryCtaText: `Launch ${cleanedBrandName}`,
      primaryCtaLink: '#launch',
      secondaryCtaText: 'Download Architecture Kit',
      secondaryCtaLink: '#kit'
    },
    {
      id: `footer-${Date.now()}`,
      type: 'footer',
      visible: true,
      title: cleanedBrandName.toUpperCase(),
      subtitle: 'Awwwards-Inspired AI Landing Page Crafting Engine',
      description: `Designed & Engineered by HamzArtisan AI. All rights reserved © 2026 ${cleanedBrandName}.`
    }
  ];

  return {
    id: `page-${Date.now()}`,
    title: `${cleanedBrandName} — High-Artisan Experience`,
    tagline: `Crafting breathtaking digital experiences for ${prompt.slice(0, 45)}...`,
    vibe,
    fontPairing,
    palette,
    effects: {
      grainIntensity: 25,
      enableCustomCursor: true,
      enableParallax: true,
      glassmorphismLevel: 'heavy',
      borderRadius: vibe === 'haute-noir' ? 'sm' : vibe === 'cyber-surrealist' ? 'lg' : 'md',
      bgGradient: true
    },
    sections
  };
}

function extractBrandFromPrompt(prompt: string): string {
  const words = prompt.trim().split(/\s+/);
  if (words.length > 0 && words[0].length > 2) {
    const candidate = words[0].replace(/[^a-zA-Z0-9]/g, '');
    if (candidate) {
      return candidate.charAt(0).toUpperCase() + candidate.slice(1);
    }
  }
  return 'AURA';
}

function synthesizeHeroTitle(prompt: string, brandName: string): string {
  const pLower = prompt.toLowerCase();
  if (pLower.includes('architecture') || pLower.includes('building') || pLower.includes('space')) {
    return `${brandName} — Spatial Monoliths & Structural Art`;
  }
  if (pLower.includes('ai') || pLower.includes('tech') || pLower.includes('saas') || pLower.includes('crypto')) {
    return `Next-Dimensional Intelligence Built For ${brandName}`;
  }
  if (pLower.includes('fashion') || pLower.includes('luxury') || pLower.includes('jewelry')) {
    return `${brandName} — High Couture & Sculptural Elegance`;
  }
  if (pLower.includes('wellness') || pLower.includes('organic') || pLower.includes('beauty')) {
    return `${brandName} — Bio-Cellular Botanical Harmony`;
  }
  return `${brandName} — Crafting Extraordinary Digital Sanctuaries`;
}

function synthesizeHeroSubtitle(prompt: string): string {
  if (prompt.length > 20) {
    return `Redefining industry standards with ${prompt.slice(0, 80)}.`;
  }
  return 'Conceiving iconic visual narratives and timeless digital platforms for visionaries worldwide.';
}

async function callExternalAiApi(apiConfig: ApiConfig, params: GeneratePromptParams): Promise<LandingPageConfig | null> {
  // Safe external API handler for OpenAI / Gemini / OpenRouter if provided
  const systemPrompt = `You are a world-class award-winning web designer who wins Awwwards Site of the Day. 
Given the user request, return a valid JSON object matching the LandingPageConfig schema with creative, compelling copywriting and section structures.`;
  
  const userContent = `Brand: ${params.brandName || 'Unspecified'}
Prompt: ${params.prompt}
Vibe: ${params.vibe}
Font Pairing: ${params.fontPairing}`;

  let endpoint = '';
  let headers: Record<string, string> = { 'Content-Type': 'application/json' };
  let body: any = {};

  if (apiConfig.provider === 'openai') {
    endpoint = 'https://api.openai.com/v1/chat/completions';
    headers['Authorization'] = `Bearer ${apiConfig.apiKey}`;
    body = {
      model: apiConfig.model || 'gpt-4o',
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userContent }
      ]
    };
  } else if (apiConfig.provider === 'gemini') {
    endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${apiConfig.model || 'gemini-1.5-flash'}:generateContent?key=${apiConfig.apiKey}`;
    body = {
      contents: [{ parts: [{ text: `${systemPrompt}\n\n${userContent}` }] }]
    };
  } else if (apiConfig.provider === 'openrouter') {
    endpoint = 'https://openrouter.ai/api/v1/chat/completions';
    headers['Authorization'] = `Bearer ${apiConfig.apiKey}`;
    body = {
      model: apiConfig.model || 'anthropic/claude-3.5-sonnet',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userContent }
      ]
    };
  }

  const res = await fetch(endpoint, { method: 'POST', headers, body: JSON.stringify(body) });
  if (!res.ok) {
    throw new Error(`API returned status ${res.status}`);
  }

  const data = await res.json();
  let jsonStr = '';
  if (apiConfig.provider === 'gemini') {
    jsonStr = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  } else {
    jsonStr = data.choices?.[0]?.message?.content || '';
  }

  const parsed = JSON.parse(jsonStr);
  if (parsed && parsed.title && parsed.sections) {
    return parsed as LandingPageConfig;
  }
  return null;
}
