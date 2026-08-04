export type DesignVibe = 
  | 'haute-noir' 
  | 'cyber-surrealist' 
  | 'kinfolk-minimal' 
  | 'swiss-grid' 
  | 'organic-botanical' 
  | 'neon-cyberpunk';

export type FontPairing = 
  | 'playfair-inter' 
  | 'syne-jakarta' 
  | 'cormorant-outfit' 
  | 'space-mono' 
  | 'italiana-sans';

export type SectionType = 
  | 'hero' 
  | 'features' 
  | 'gallery' 
  | 'stats' 
  | 'testimonials' 
  | 'pricing' 
  | 'faq' 
  | 'cta' 
  | 'footer';

export interface ColorPalette {
  primary: string;       // e.g. #09090b
  secondary: string;     // e.g. #121118
  accent: string;        // e.g. #e6c894
  accentSecondary: string;// e.g. #b89759
  textPrimary: string;   // e.g. #f4f0ea
  textSecondary: string; // e.g. #a1a1aa
  cardBg: string;        // e.g. #181720
  border: string;        // e.g. #27272a
}

export interface SectionItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  icon?: string;
  tag?: string;
  statNumber?: string;
  statLabel?: string;
  price?: string;
  period?: string;
  ctaText?: string;
  ctaLink?: string;
  highlight?: boolean;
}

export interface SectionData {
  id: string;
  type: SectionType;
  visible: boolean;
  badge?: string;
  title: string;
  subtitle?: string;
  description?: string;
  primaryCtaText?: string;
  primaryCtaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  image?: string;
  videoUrl?: string;
  items?: SectionItem[];
  layoutStyle?: 'editorial' | 'grid' | 'split' | 'centered' | 'marquee' | 'bento';
}

export interface EffectSettings {
  grainIntensity: number; // 0 to 100
  enableCustomCursor: boolean;
  enableParallax: boolean;
  glassmorphismLevel: 'none' | 'subtle' | 'heavy' | 'ultra';
  borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'full';
  bgGradient: boolean;
}

export interface LandingPageConfig {
  id: string;
  title: string;
  tagline: string;
  vibe: DesignVibe;
  fontPairing: FontPairing;
  palette: ColorPalette;
  effects: EffectSettings;
  sections: SectionData[];
}

export interface ArchetypePreset {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  thumbnail: string;
  config: LandingPageConfig;
}

export interface ApiConfig {
  provider: 'gemini' | 'openai' | 'openrouter';
  apiKey: string;
  model: string;
}

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';
