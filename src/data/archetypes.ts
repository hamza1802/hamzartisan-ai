import type { ArchetypePreset } from '../types/landingPage';

export const ARCHETYPES: ArchetypePreset[] = [
  {
    id: 'maison-atelier',
    name: 'Maison Atelier',
    subtitle: 'Haute Couture Architecture & Luxury Spatial Design Studio',
    category: 'Architecture & Luxury',
    thumbnail: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    config: {
      id: 'preset-maison',
      title: 'Maison Atelier — Architectural Sanctuaries',
      tagline: 'Crafting timeless spatial sculptures for visionary patrons worldwide.',
      vibe: 'haute-noir',
      fontPairing: 'playfair-inter',
      palette: {
        primary: '#0a0908',
        secondary: '#141210',
        accent: '#e6c894',
        accentSecondary: '#c8a668',
        textPrimary: '#f8f5f0',
        textSecondary: '#a39e93',
        cardBg: '#1a1815',
        border: '#2a2621'
      },
      effects: {
        grainIntensity: 25,
        enableCustomCursor: true,
        enableParallax: true,
        glassmorphismLevel: 'heavy',
        borderRadius: 'sm',
        bgGradient: true
      },
      sections: [
        {
          id: 'hero-maison',
          type: 'hero',
          visible: true,
          badge: 'Awwwards Site of the Month 2026',
          title: 'Architectural Sanctuaries for the Digital Era',
          subtitle: 'Where monolithic minimalist geometry merges with organic daylight and high craftsmanship.',
          description: 'We conceive bespoke residential monoliths, private galleries, and pavilion estates engineered with brutalist elegance and sustainable luxury.',
          primaryCtaText: 'Inquire Private Commission',
          primaryCtaLink: '#contact',
          secondaryCtaText: 'Explore Monograph 2026',
          secondaryCtaLink: '#gallery',
          image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
          layoutStyle: 'editorial'
        },
        {
          id: 'stats-maison',
          type: 'stats',
          visible: true,
          badge: 'Distinctions & Scale',
          title: 'Global Impact & Precision Engineering',
          subtitle: 'Quantifying two decades of architectural mastery.',
          layoutStyle: 'grid',
          items: [
            { id: 'st-1', title: 'Commissions Built', statNumber: '$420M+', statLabel: 'Total Portfolio Valuations' },
            { id: 'st-2', title: 'Global Recognition', statNumber: '18', statLabel: 'International Architecture Laurels' },
            { id: 'st-3', title: 'Material Longevity', statNumber: '100 Yrs', statLabel: 'Structural Guarantee Metric' },
            { id: 'st-4', title: 'Carbon Neutrality', statNumber: '99.4%', statLabel: 'Net-Zero Thermal Efficiency' }
          ]
        },
        {
          id: 'features-maison',
          type: 'features',
          visible: true,
          badge: 'Design Philosophy',
          title: 'The Four Pillars of Spatial Alchemy',
          subtitle: 'How we transform raw concrete, limestone, and light into living emotional sanctuaries.',
          layoutStyle: 'bento',
          items: [
            {
              id: 'f-1',
              title: 'Monolithic Massing',
              subtitle: 'Sculptural Concrete & Limestone',
              description: 'Pure geometric volumes shaped to frame raw natural light and sky horizons without structural friction.',
              icon: 'Box',
              image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=600&auto=format&fit=crop'
            },
            {
              id: 'f-2',
              title: 'Acoustic Solitude',
              subtitle: 'Zero-Decibel Interior Shields',
              description: 'Triple-glazed double facade engineering insulating your living experience from metropolitan frequency.',
              icon: 'Shield',
              image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=600&auto=format&fit=crop'
            },
            {
              id: 'f-3',
              title: 'Biophilic Integration',
              subtitle: 'Subterranean Gardens & Water Courtyards',
              description: 'Harmonizing structural walls with living botanical water systems that cool and purify interior air naturally.',
              icon: 'Sun',
              image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=600&auto=format&fit=crop'
            }
          ]
        },
        {
          id: 'gallery-maison',
          type: 'gallery',
          visible: true,
          badge: 'Selected Portfolio',
          title: 'Recent Monoliths & Private Havens',
          subtitle: 'A curated glimpse into our completed spatial commissions across Kyoto, Zurich, and Big Sur.',
          layoutStyle: 'marquee',
          items: [
            {
              id: 'g-1',
              title: 'Villa Obsidian',
              subtitle: 'Kyoto Highlands, Japan',
              description: 'Charred cedar facade combined with black basalt stone cantilever over bamboo pine forest.',
              image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop',
              tag: 'Completed 2025'
            },
            {
              id: 'g-2',
              title: 'The Dune Pavilion',
              subtitle: 'Comporta Coast, Portugal',
              description: 'Fluid sand-pigmented rammed earth walls featuring subterranean wine cellar & infinite pool.',
              image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=800&auto=format&fit=crop',
              tag: 'Completed 2026'
            },
            {
              id: 'g-3',
              title: 'Alpine Monolith',
              subtitle: 'Engadin Valley, Switzerland',
              description: 'Ultra-clear glass curtain wall with heated local granite slate and subterranean spa atrium.',
              image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop',
              tag: 'Completed 2025'
            }
          ]
        },
        {
          id: 'testimonials-maison',
          type: 'testimonials',
          visible: true,
          badge: 'Client Voices',
          title: 'Echoes of Patron Satisfaction',
          subtitle: 'Reflections from visionaries who reside inside our spatial creations.',
          layoutStyle: 'editorial',
          items: [
            {
              id: 't-1',
              title: 'Lord Harrison Vance',
              subtitle: 'Patron of Villa Obsidian',
              description: 'Maison Atelier did not merely build a home; they sculpted a sanctuary that changes the way my family experiences dawn, light, and silence.',
              icon: 'Quote'
            },
            {
              id: 't-2',
              title: 'Evelyn St. Clair',
              subtitle: 'Founder of St. Clair Art Foundation',
              description: 'The precision of their concrete finishes and shadow play rivals the finest minimalist sculptures in modern museums.',
              icon: 'Quote'
            }
          ]
        },
        {
          id: 'pricing-maison',
          type: 'pricing',
          visible: true,
          badge: 'Commission Tiers',
          title: 'Engaging Maison Atelier',
          subtitle: 'Transparent structural advisory and full turn-key architectural design retained services.',
          layoutStyle: 'grid',
          items: [
            {
              id: 'p-1',
              title: 'Concept Monograph',
              price: '$45,000',
              period: 'fixed retainer',
              description: 'Complete architectural concept, site topographical analysis, 3D daylight render suite & material palette selection.',
              ctaText: 'Reserve Concept Slot',
              ctaLink: '#contact'
            },
            {
              id: 'p-2',
              title: 'Full Commission & Build',
              price: '$250,000+',
              period: 'project basis',
              description: 'End-to-end master planning, structural engineering, custom interior furniture creation, and site oversight.',
              highlight: true,
              ctaText: 'Schedule Private Audience',
              ctaLink: '#contact'
            }
          ]
        },
        {
          id: 'cta-maison',
          type: 'cta',
          visible: true,
          badge: 'Begin Your Odyssey',
          title: 'Ready to Construct Your Legacy Monolith?',
          subtitle: 'We limit our atelier to four bespoke residential commissions per calendar year to preserve uncompromising perfection.',
          primaryCtaText: 'Request Private Portfolio Consultation',
          primaryCtaLink: '#contact',
          secondaryCtaText: 'Download Atelier Journal (PDF)',
          secondaryCtaLink: '#journal'
        },
        {
          id: 'footer-maison',
          type: 'footer',
          visible: true,
          title: 'MAISON ATELIER',
          subtitle: 'Architectural Sanctuaries & Monolithic Art',
          description: 'Paris — Kyoto — Zurich — New York. All rights reserved © 2026 Maison Atelier Group.'
        }
      ]
    }
  },

  {
    id: 'vortex-quantum',
    name: 'Vortex Quantum',
    subtitle: 'Next-Generation DeepTech AI Engine & Autonomous Compute Platform',
    category: 'Cyber-Surrealist DeepTech',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
    config: {
      id: 'preset-vortex',
      title: 'Vortex Quantum — Neural Matrix Compute Engine',
      tagline: 'Autonomous AI agents executing high-dimensional compute with sub-millisecond latent intelligence.',
      vibe: 'cyber-surrealist',
      fontPairing: 'space-mono',
      palette: {
        primary: '#050508',
        secondary: '#0c0a14',
        accent: '#a78bfa',
        accentSecondary: '#ec4899',
        textPrimary: '#f3f4f6',
        textSecondary: '#9ca3af',
        cardBg: '#13111f',
        border: '#27223b'
      },
      effects: {
        grainIntensity: 40,
        enableCustomCursor: true,
        enableParallax: true,
        glassmorphismLevel: 'ultra',
        borderRadius: 'lg',
        bgGradient: true
      },
      sections: [
        {
          id: 'hero-vortex',
          type: 'hero',
          visible: true,
          badge: 'Vortex Kernel v4.2 Live',
          title: 'High-Dimensional Autonomous Intelligence',
          subtitle: 'Deploy hyper-optimized neural models with zero-latency streaming and distributed swarm execution.',
          description: 'Engineered for frontier AI labs and quantitative firms requiring trillion-parameter real-time reasoning matrix.',
          primaryCtaText: 'Initialize Neural Cluster',
          primaryCtaLink: '#start',
          secondaryCtaText: 'Read Whitepaper v4.2',
          secondaryCtaLink: '#docs',
          image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
          layoutStyle: 'split'
        },
        {
          id: 'stats-vortex',
          type: 'stats',
          visible: true,
          badge: 'Performance Telemetry',
          title: 'Unrivaled Speed & Swarm Bandwidth',
          subtitle: 'Benchmarked across 100,000 concurrent inference requests.',
          layoutStyle: 'grid',
          items: [
            { id: 'st-v1', title: 'Latency Floor', statNumber: '0.4ms', statLabel: 'P99 Time-to-First-Token' },
            { id: 'st-v2', title: 'Swarm Nodes', statNumber: '1.2M', statLabel: 'Active GPU Interconnects' },
            { id: 'st-v3', title: 'Accuracy Index', statNumber: '99.98%', statLabel: 'Deterministic Verification' },
            { id: 'st-v4', title: 'Data Throughput', statNumber: '40 TB/s', statLabel: 'Zero-Copy Optical Pipeline' }
          ]
        },
        {
          id: 'features-vortex',
          type: 'features',
          visible: true,
          badge: 'Matrix Architecture',
          title: 'Quantum-Inspired Neural Hardware Engine',
          subtitle: 'Break away from traditional bottlenecked compute constraints.',
          layoutStyle: 'grid',
          items: [
            {
              id: 'fv-1',
              title: 'Sub-Atomic Context Windows',
              subtitle: '10M Token Instant Recall',
              description: 'Memory streaming using compressed topological graph embeddings without KV-cache degradation.',
              icon: 'Cpu'
            },
            {
              id: 'fv-2',
              title: 'Self-Synthesizing Code Swarms',
              subtitle: 'Automated Refactoring Pipeline',
              description: 'Autonomous compiler subagents testing and validating production code in isolated sandboxes.',
              icon: 'Terminal'
            },
            {
              id: 'fv-3',
              title: 'Zero-Knowledge Guardrails',
              subtitle: 'Hardware-Enforced Privacy',
              description: 'Encrypt model weights and live telemetry using SGX enclave hardware verification.',
              icon: 'Lock'
            }
          ]
        },
        {
          id: 'cta-vortex',
          type: 'cta',
          visible: true,
          badge: 'Instant Access',
          title: 'Claim Your 100,000 Compute Credits',
          subtitle: 'Experience sub-millisecond AI model routing with complete SDK support for Python, Rust, and TypeScript.',
          primaryCtaText: 'Generate API Key',
          primaryCtaLink: '#key',
          secondaryCtaText: 'View Live Telemetry Dashboard',
          secondaryCtaLink: '#status'
        },
        {
          id: 'footer-vortex',
          type: 'footer',
          visible: true,
          title: 'VORTEX COMPUTATIONAL LABS',
          subtitle: 'Frontier AI Swarm Infrastructure',
          description: 'San Francisco — Tokyo — Zurich. Copyright © 2026 Vortex Compute Inc.'
        }
      ]
    }
  },

  {
    id: 'sora-studio',
    name: 'Sora Creative Studio',
    subtitle: 'Scandinavian Minimalist Branding, Identity & Motion Design Agency',
    category: 'Minimal Scandinavian Agency',
    thumbnail: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
    config: {
      id: 'preset-sora',
      title: 'Sora — Minimalist Brand Atelier & Digital Motion',
      tagline: 'We craft poetic visual systems for iconic brands of tomorrow.',
      vibe: 'kinfolk-minimal',
      fontPairing: 'syne-jakarta',
      palette: {
        primary: '#0e0f12',
        secondary: '#181a20',
        accent: '#d4cfbd',
        accentSecondary: '#8a887a',
        textPrimary: '#f7f6f2',
        textSecondary: '#9e9c93',
        cardBg: '#1f2129',
        border: '#2c2f3b'
      },
      effects: {
        grainIntensity: 15,
        enableCustomCursor: true,
        enableParallax: false,
        glassmorphismLevel: 'subtle',
        borderRadius: 'md',
        bgGradient: false
      },
      sections: [
        {
          id: 'hero-sora',
          type: 'hero',
          visible: true,
          badge: 'Design Agency of the Year 2026',
          title: 'We Elevate Products Into Cultural Icons',
          subtitle: 'Scandinavian clarity meets tactile digital craftsmanship.',
          description: 'Sora is an independent branding & motion studio operating out of Stockholm and Copenhagen. We partner with luxury, tech, and lifestyle pioneers.',
          primaryCtaText: 'View Case Studies',
          primaryCtaLink: '#work',
          secondaryCtaText: 'Start a Project',
          secondaryCtaLink: '#contact',
          image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
          layoutStyle: 'centered'
        },
        {
          id: 'gallery-sora',
          type: 'gallery',
          visible: true,
          badge: 'Curated Works',
          title: 'Recent Brand Transformation Case Studies',
          subtitle: 'A selection of identity, motion, and digital platforms crafted in 2025–2026.',
          layoutStyle: 'grid',
          items: [
            {
              id: 'gs-1',
              title: 'Luminary Audio Identity',
              subtitle: 'Nordic Sound Brand System',
              description: 'Packaging design, tactile physical hardware interfaces, and spatial audio UI motion.',
              image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800&auto=format&fit=crop',
              tag: 'Branding & Motion'
            },
            {
              id: 'gs-2',
              title: 'Aethel EV Vehicle UX',
              subtitle: 'Electric Mobility Interface',
              description: 'Minimal dashboard instrument cluster with tactile glass feedback for Scandinavian electric supercar.',
              image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop',
              tag: 'Digital UX'
            }
          ]
        },
        {
          id: 'footer-sora',
          type: 'footer',
          visible: true,
          title: 'SORA CREATIVE STUDIO',
          subtitle: 'Scandinavian Brand & Motion Design',
          description: 'Stockholm — Copenhagen. © 2026 Sora Studio AB.'
        }
      ]
    }
  },

  {
    id: 'velour-audio',
    name: 'Velour Sound System',
    subtitle: 'High-End Audiophile Hardware, Magnetic Drivers & Spatial Acoustics',
    category: 'Luxury Hardware & Audio',
    thumbnail: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800&auto=format&fit=crop',
    config: {
      id: 'preset-velour',
      title: 'Velour — Planar Magnetic Spatial Headphones',
      tagline: 'Immerse your senses in uncompressed 32-bit studio master resonance.',
      vibe: 'haute-noir',
      fontPairing: 'cormorant-outfit',
      palette: {
        primary: '#08080a',
        secondary: '#121216',
        accent: '#f3c178',
        accentSecondary: '#d89c46',
        textPrimary: '#fbfaf8',
        textSecondary: '#a5a4a0',
        cardBg: '#181820',
        border: '#282834'
      },
      effects: {
        grainIntensity: 20,
        enableCustomCursor: true,
        enableParallax: true,
        glassmorphismLevel: 'heavy',
        borderRadius: 'sm',
        bgGradient: true
      },
      sections: [
        {
          id: 'hero-velour',
          type: 'hero',
          visible: true,
          badge: 'Audiophile Excellence Award 2026',
          title: 'Uncompressed Spatial Acoustic Purity',
          subtitle: 'Bespoke hand-wound beryllium planar drivers paired with solid walnut earcups.',
          description: 'Engineered in Munich for mastering sound engineers and discerning classical audiophiles.',
          primaryCtaText: 'Experience Velour Master $2,490',
          primaryCtaLink: '#buy',
          secondaryCtaText: 'Explore Sound Specs',
          secondaryCtaLink: '#specs',
          image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1200&auto=format&fit=crop',
          layoutStyle: 'editorial'
        },
        {
          id: 'features-velour',
          type: 'features',
          visible: true,
          badge: 'Acoustic Mastery',
          title: 'Engineering Beyond Harmonic Distortion',
          subtitle: 'Discover the technological breakthroughs behind zero-fatigue listening.',
          layoutStyle: 'bento',
          items: [
            {
              id: 'vf-1',
              title: '99.999% Purity Beryllium Diaphragm',
              subtitle: 'Ultra-Fast Dynamic Transient Response',
              description: 'Nanometer-thin driver foil providing distortion-free high frequencies up to 50,000 Hz.',
              icon: 'Disc'
            },
            {
              id: 'vf-2',
              title: 'Acoustic Chamber Calibration',
              subtitle: 'Open-Back Organic Soundstage',
              description: 'Precision milled aluminum resonance chambers creating a 3D binaural listening sphere.',
              icon: 'Radio'
            }
          ]
        },
        {
          id: 'pricing-velour',
          type: 'pricing',
          visible: true,
          badge: 'Limited Production',
          title: 'Reserve Your Individually Serialized Pair',
          subtitle: 'Each unit is individually tested and calibrated with a signed acoustic spectrum report.',
          layoutStyle: 'grid',
          items: [
            {
              id: 'vp-1',
              title: 'Velour Reference Edition',
              price: '$1,890',
              period: 'per unit',
              description: 'Aircraft aluminum earcups, memory foam lambskin pads, custom braided balance cable.',
              ctaText: 'Order Reference',
              ctaLink: '#buy'
            },
            {
              id: 'vp-2',
              title: 'Velour Master Monolith',
              price: '$2,890',
              period: 'per unit',
              description: 'Solid Bavarian Walnut earcups, 24k gold contacts, hardwood mahogany display case.',
              highlight: true,
              ctaText: 'Order Master Edition',
              ctaLink: '#buy'
            }
          ]
        },
        {
          id: 'footer-velour',
          type: 'footer',
          visible: true,
          title: 'VELOUR SOUNDSYSTEM',
          subtitle: 'Munich Handcrafted Acoustic Instruments',
          description: 'Munich — Vienna — Tokyo. All rights reserved © 2026 Velour Audio GmbH.'
        }
      ]
    }
  },

  {
    id: 'solstice-botanicals',
    name: 'Solstice Botanicals',
    subtitle: 'Organic Luxury Skincare & Bio-Cellular Botanical Elixirs',
    category: 'Organic Luxury & Wellness',
    thumbnail: 'https://images.unsplash.com/photo-1608248597261-833258657b45?q=80&w=800&auto=format&fit=crop',
    config: {
      id: 'preset-solstice',
      title: 'Solstice Botanicals — Bio-Cellular Skin Alchemy',
      tagline: 'Wild-harvested botanical nectar infused with cold-pressed Alpine stem cell extracts.',
      vibe: 'organic-botanical',
      fontPairing: 'italiana-sans',
      palette: {
        primary: '#090d0b',
        secondary: '#111714',
        accent: '#d4ceb8',
        accentSecondary: '#8a9a86',
        textPrimary: '#f6f5f0',
        textSecondary: '#9aa598',
        cardBg: '#161f1a',
        border: '#27352d'
      },
      effects: {
        grainIntensity: 18,
        enableCustomCursor: true,
        enableParallax: true,
        glassmorphismLevel: 'subtle',
        borderRadius: 'full',
        bgGradient: true
      },
      sections: [
        {
          id: 'hero-solstice',
          type: 'hero',
          visible: true,
          badge: 'Ecocert & COSMOS Certified 100% Organic',
          title: 'Wild Harvested Alpine Skin Elixirs',
          subtitle: 'Restoring natural radiance with high-altitude bioactive flower oils.',
          description: 'Crafted in small batches in Grasse, France using moon-aligned distillation methods.',
          primaryCtaText: 'Discover The Nectar Serum $180',
          primaryCtaLink: '#shop',
          secondaryCtaText: 'Botanical Origin Story',
          secondaryCtaLink: '#story',
          image: 'https://images.unsplash.com/photo-1608248597261-833258657b45?q=80&w=1200&auto=format&fit=crop',
          layoutStyle: 'editorial'
        },
        {
          id: 'features-solstice',
          type: 'features',
          visible: true,
          badge: 'Pure Botanical Chemistry',
          title: 'Nurturing Cellular Longevity',
          subtitle: 'Free of synthetic preservatives, micro-plastics, or artificial fragrance.',
          layoutStyle: 'bento',
          items: [
            {
              id: 'sb-1',
              title: 'Snow Algae Stem Cells',
              subtitle: 'Glacial Altitude Longevity',
              description: 'Protects skin lipid barrier against severe climate dehydration and UV stress.',
              icon: 'Leaf'
            },
            {
              id: 'sb-2',
              title: 'Cold-Pressed Rosehip Nectar',
              subtitle: 'Rich in Natural Retinoids',
              description: 'Enhances cellular turnover and restores youthful skin elasticity overnight.',
              icon: 'Droplet'
            }
          ]
        },
        {
          id: 'footer-solstice',
          type: 'footer',
          visible: true,
          title: 'SOLSTICE BOTANICALS',
          subtitle: 'Grasse High Organic Skin Laboratory',
          description: 'Grasse — Zurich. © 2026 Solstice Botanicals SARL.'
        }
      ]
    }
  },

  {
    id: 'krypton-lab',
    name: 'Krypton Lab',
    subtitle: 'Neo-Brutalist Digital Art Platform & Generative Artifact Vault',
    category: 'Brutalist Web3 & Digital Art',
    thumbnail: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=800&auto=format&fit=crop',
    config: {
      id: 'preset-krypton',
      title: 'Krypton Lab — Generative Code & Digital Artifacts',
      tagline: 'On-chain generative shaders, brutalist art matrices, and autonomous NFT vaults.',
      vibe: 'neon-cyberpunk',
      fontPairing: 'space-mono',
      palette: {
        primary: '#040404',
        secondary: '#0e0e0e',
        accent: '#e6c894',
        accentSecondary: '#34d399',
        textPrimary: '#ffffff',
        textSecondary: '#888888',
        cardBg: '#141414',
        border: '#333333'
      },
      effects: {
        grainIntensity: 50,
        enableCustomCursor: true,
        enableParallax: true,
        glassmorphismLevel: 'none',
        borderRadius: 'none',
        bgGradient: false
      },
      sections: [
        {
          id: 'hero-krypton',
          type: 'hero',
          visible: true,
          badge: '[Artifact Vault #0849]',
          title: 'ON-CHAIN GENERATIVE ALGORITHM MATRIX',
          subtitle: 'Immutable code sculptures rendered entirely inside WebGL GPU shaders.',
          description: 'Zero IPFS dependencies. Pure GLSL algorithms executed directly on Ethereum blockchain.',
          primaryCtaText: 'Mint Artifact #0849 (0.45 ETH)',
          primaryCtaLink: '#mint',
          secondaryCtaText: 'Inspect Shader Source Code',
          secondaryCtaLink: '#code',
          image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1200&auto=format&fit=crop',
          layoutStyle: 'editorial'
        },
        {
          id: 'stats-krypton',
          type: 'stats',
          visible: true,
          badge: '[Vault Metrics]',
          title: 'IMMUTABLE RECORD SYSTEM',
          subtitle: 'Real-time telemetry from on-chain smart contracts.',
          layoutStyle: 'grid',
          items: [
            { id: 'ks-1', title: 'Total Volume', statNumber: '8,400 ETH', statLabel: 'Secondary Marketplace Sales' },
            { id: 'ks-2', title: 'Generative Collectors', statNumber: '2,140', statLabel: 'Unique Wallet Holders' }
          ]
        },
        {
          id: 'footer-krypton',
          type: 'footer',
          visible: true,
          title: 'KRYPTON DIGITAL ARTIFACT LAB',
          subtitle: 'Autonomous On-Chain GLSL Shaders',
          description: 'BLOCK #19842109. All rights reserved © 2026 Krypton Lab.'
        }
      ]
    }
  }
];
