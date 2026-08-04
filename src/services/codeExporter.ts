import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import type { LandingPageConfig } from '../types/landingPage';

export function generateStandaloneHtml(config: LandingPageConfig): string {
  const p = config.palette;
  const f = config.fontPairing;

  const fontFamilies: Record<string, string> = {
    'playfair-inter': "'Playfair Display', serif",
    'syne-jakarta': "'Syne', sans-serif",
    'cormorant-outfit': "'Cormorant Garamond', serif",
    'space-mono': "'Space Grotesk', sans-serif",
    'italiana-sans': "'Italiana', serif"
  };

  const selectedHeaderFont = fontFamilies[f] || fontFamilies['playfair-inter'];

  const sectionsHtml = config.sections
    .filter((s) => s.visible)
    .map((s) => renderSectionHtml(s))
    .join('\n\n');

  return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(config.title)}</title>
  <meta name="description" content="${escapeHtml(config.tagline)}">
  
  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Italiana&family=JetBrains+Mono:wght@400;500&family=Outfit:wght@300;400;600&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;600;700&family=Space+Grotesk:wght@400;600;700&family=Syne:wght@600;700;800&display=swap" rel="stylesheet">
  
  <style>
    :root {
      --color-primary: ${p.primary};
      --color-secondary: ${p.secondary};
      --color-accent: ${p.accent};
      --color-accent-sec: ${p.accentSecondary};
      --color-text-primary: ${p.textPrimary};
      --color-text-secondary: ${p.textSecondary};
      --color-card-bg: ${p.cardBg};
      --color-border: ${p.border};
      --font-header: ${selectedHeaderFont};
      --font-body: 'Plus Jakarta Sans', sans-serif;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background-color: var(--color-primary);
      color: var(--color-text-primary);
      font-family: var(--font-body);
      line-height: 1.6;
      overflow-x: hidden;
    }

    h1, h2, h3, .font-header {
      font-family: var(--font-header);
      font-weight: 700;
      letter-spacing: -0.02em;
    }

    a { color: inherit; text-decoration: none; }
    
    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      padding: 0.35rem 0.9rem;
      font-size: 0.75rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      border-radius: 9999px;
      background: rgba(230, 200, 148, 0.1);
      border: 1px solid var(--color-accent);
      color: var(--color-accent);
      margin-bottom: 1.5rem;
    }

    .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.85rem 2rem;
      background: var(--color-accent);
      color: var(--color-primary);
      font-weight: 600;
      border-radius: 0.5rem;
      transition: all 0.3s ease;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px rgba(230, 200, 148, 0.3);
    }

    .btn-secondary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0.85rem 2rem;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--color-border);
      color: var(--color-text-primary);
      font-weight: 500;
      border-radius: 0.5rem;
      transition: all 0.3s ease;
    }

    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: var(--color-accent);
    }

    .card {
      background: var(--color-card-bg);
      border: 1px solid var(--color-border);
      border-radius: 0.75rem;
      padding: 2rem;
      transition: transform 0.3s ease, border-color 0.3s ease;
    }

    .card:hover {
      transform: translateY(-4px);
      border-color: var(--color-accent);
    }

    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2rem; }
    .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; }
    .grid-4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem; }

    section { padding: 6rem 0; border-bottom: 1px solid rgba(255, 255, 255, 0.05); }

    .hero-section {
      padding: 8rem 0 6rem 0;
      text-align: center;
    }

    .hero-title {
      font-size: clamp(2.5rem, 5vw, 4.5rem);
      line-height: 1.1;
      margin-bottom: 1.5rem;
    }

    .hero-subtitle {
      font-size: 1.25rem;
      color: var(--color-text-secondary);
      max-width: 720px;
      margin: 0 auto 2.5rem auto;
    }

    .hero-img {
      width: 100%;
      max-height: 580px;
      object-fit: cover;
      border-radius: 1rem;
      border: 1px solid var(--color-border);
      margin-top: 3rem;
    }

    /* Noise overlay */
    .noise-bg {
      position: fixed;
      top: 0; left: 0; width: 100vw; height: 100vh;
      pointer-events: none;
      z-index: 9999;
      opacity: 0.035;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }
  </style>
</head>
<body>
  <div class="noise-bg"></div>

  <!-- Navigation Header -->
  <header style="position: sticky; top: 0; z-index: 100; backdrop-filter: blur(12px); background: rgba(9, 9, 11, 0.8); border-bottom: 1px solid var(--color-border); padding: 1.2rem 0;">
    <div class="container" style="display: flex; justify-content: space-between; align-items: center;">
      <a href="#" class="font-header" style="font-size: 1.4rem; color: var(--color-text-primary); text-transform: uppercase; letter-spacing: 0.05em;">${escapeHtml(config.title.split('—')[0].trim())}</a>
      <a href="#contact" class="btn-primary" style="padding: 0.5rem 1.2rem; font-size: 0.85rem;">Inquire Atelier</a>
    </div>
  </header>

  <main>
    ${sectionsHtml}
  </main>

  <script>
    console.log("Exported from HAMZARTISAN AI Studio.");
  </script>
</body>
</html>`;
}

function renderSectionHtml(s: any): string {
  switch (s.type) {
    case 'hero':
      return `<section class="hero-section">
  <div class="container">
    ${s.badge ? `<div class="badge">${escapeHtml(s.badge)}</div>` : ''}
    <h1 class="hero-title">${escapeHtml(s.title)}</h1>
    <p class="hero-subtitle">${escapeHtml(s.subtitle || s.description || '')}</p>
    <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
      ${s.primaryCtaText ? `<a href="${s.primaryCtaLink || '#'}" class="btn-primary">${escapeHtml(s.primaryCtaText)}</a>` : ''}
      ${s.secondaryCtaText ? `<a href="${s.secondaryCtaLink || '#'}" class="btn-secondary">${escapeHtml(s.secondaryCtaText)}</a>` : ''}
    </div>
    ${s.image ? `<img src="${s.image}" alt="${escapeHtml(s.title)}" class="hero-img" loading="lazy" />` : ''}
  </div>
</section>`;

    case 'features':
      return `<section id="features">
  <div class="container">
    <div style="text-align: center; margin-bottom: 3.5rem;">
      ${s.badge ? `<div class="badge">${escapeHtml(s.badge)}</div>` : ''}
      <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">${escapeHtml(s.title)}</h2>
      ${s.subtitle ? `<p style="color: var(--color-text-secondary); max-width: 600px; margin: 0 auto;">${escapeHtml(s.subtitle)}</p>` : ''}
    </div>
    <div class="grid-3">
      ${(s.items || []).map((item: any) => `
        <div class="card">
          ${item.image ? `<img src="${item.image}" alt="${escapeHtml(item.title)}" style="width: 100%; height: 180px; object-fit: cover; border-radius: 0.5rem; margin-bottom: 1.2rem;" />` : ''}
          <h3 style="font-size: 1.3rem; margin-bottom: 0.5rem;">${escapeHtml(item.title)}</h3>
          ${item.subtitle ? `<div style="font-size: 0.85rem; color: var(--color-accent); margin-bottom: 0.75rem; font-weight: 600;">${escapeHtml(item.subtitle)}</div>` : ''}
          <p style="color: var(--color-text-secondary); font-size: 0.95rem;">${escapeHtml(item.description || '')}</p>
        </div>
      `).join('')}
    </div>
  </div>
</section>`;

    case 'stats':
      return `<section id="stats" style="background: rgba(255, 255, 255, 0.02);">
  <div class="container">
    <div class="grid-4" style="text-align: center;">
      ${(s.items || []).map((item: any) => `
        <div style="padding: 1.5rem;">
          <div class="font-header" style="font-size: 3.5rem; color: var(--color-accent); line-height: 1;">${escapeHtml(item.statNumber || '100%')}</div>
          <div style="font-weight: 600; margin: 0.5rem 0 0.25rem 0;">${escapeHtml(item.title)}</div>
          <div style="font-size: 0.85rem; color: var(--color-text-secondary);">${escapeHtml(item.statLabel || '')}</div>
        </div>
      `).join('')}
    </div>
  </div>
</section>`;

    case 'gallery':
      return `<section id="gallery">
  <div class="container">
    <div style="text-align: center; margin-bottom: 3.5rem;">
      ${s.badge ? `<div class="badge">${escapeHtml(s.badge)}</div>` : ''}
      <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">${escapeHtml(s.title)}</h2>
      ${s.subtitle ? `<p style="color: var(--color-text-secondary); max-width: 600px; margin: 0 auto;">${escapeHtml(s.subtitle)}</p>` : ''}
    </div>
    <div class="grid-2">
      ${(s.items || []).map((item: any) => `
        <div class="card" style="padding: 0; overflow: hidden;">
          ${item.image ? `<img src="${item.image}" alt="${escapeHtml(item.title)}" style="width: 100%; height: 320px; object-fit: cover;" />` : ''}
          <div style="padding: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
              <h3 style="font-size: 1.4rem;">${escapeHtml(item.title)}</h3>
              ${item.tag ? `<span style="font-size: 0.75rem; color: var(--color-accent); border: 1px solid var(--color-accent); padding: 0.2rem 0.6rem; border-radius: 1rem;">${escapeHtml(item.tag)}</span>` : ''}
            </div>
            <p style="color: var(--color-text-secondary); font-size: 0.95rem;">${escapeHtml(item.description || '')}</p>
          </div>
        </div>
      `).join('')}
    </div>
  </div>
</section>`;

    case 'pricing':
      return `<section id="pricing">
  <div class="container">
    <div style="text-align: center; margin-bottom: 3.5rem;">
      ${s.badge ? `<div class="badge">${escapeHtml(s.badge)}</div>` : ''}
      <h2 style="font-size: 2.5rem; margin-bottom: 1rem;">${escapeHtml(s.title)}</h2>
      ${s.subtitle ? `<p style="color: var(--color-text-secondary); max-width: 600px; margin: 0 auto;">${escapeHtml(s.subtitle)}</p>` : ''}
    </div>
    <div class="grid-2" style="max-width: 900px; margin: 0 auto;">
      ${(s.items || []).map((item: any) => `
        <div class="card" style="${item.highlight ? 'border-color: var(--color-accent); background: rgba(230, 200, 148, 0.04);' : ''}">
          <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">${escapeHtml(item.title)}</h3>
          <div style="display: flex; align-items: baseline; gap: 0.5rem; margin: 1rem 0;">
            <span class="font-header" style="font-size: 3rem; color: var(--color-accent);">${escapeHtml(item.price || '$0')}</span>
            <span style="color: var(--color-text-secondary); font-size: 0.9rem;">/ ${escapeHtml(item.period || 'project')}</span>
          </div>
          <p style="color: var(--color-text-secondary); margin-bottom: 2rem; font-size: 0.95rem;">${escapeHtml(item.description || '')}</p>
          <a href="${item.ctaLink || '#'}" class="btn-primary" style="width: 100%; text-align: center;">${escapeHtml(item.ctaText || 'Get Started')}</a>
        </div>
      `).join('')}
    </div>
  </div>
</section>`;

    case 'cta':
      return `<section id="cta" style="background: linear-gradient(135deg, rgba(230, 200, 148, 0.08) 0%, rgba(18, 17, 24, 0.9) 100%); text-align: center;">
  <div class="container" style="max-width: 800px;">
    ${s.badge ? `<div class="badge">${escapeHtml(s.badge)}</div>` : ''}
    <h2 style="font-size: 3rem; margin-bottom: 1.2rem;">${escapeHtml(s.title)}</h2>
    <p style="color: var(--color-text-secondary); font-size: 1.2rem; margin-bottom: 2.5rem;">${escapeHtml(s.subtitle || '')}</p>
    <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
      ${s.primaryCtaText ? `<a href="${s.primaryCtaLink || '#'}" class="btn-primary" style="padding: 1rem 2.5rem; font-size: 1.05rem;">${escapeHtml(s.primaryCtaText)}</a>` : ''}
    </div>
  </div>
</section>`;

    case 'footer':
      return `<footer style="padding: 4rem 0 2rem 0; border-top: 1px solid var(--color-border); text-align: center;">
  <div class="container">
    <h3 class="font-header" style="font-size: 2rem; margin-bottom: 0.5rem; letter-spacing: 0.05em;">${escapeHtml(s.title)}</h3>
    <p style="color: var(--color-text-secondary); font-size: 0.9rem; margin-bottom: 2rem;">${escapeHtml(s.subtitle || '')}</p>
    <p style="color: rgba(255,255,255,0.4); font-size: 0.8rem;">${escapeHtml(s.description || '')}</p>
  </div>
</footer>`;

    default:
      return '';
  }
}

export function generateReactTailwindCode(config: LandingPageConfig): string {
  return `import React from 'react';
import { Sparkles, ArrowRight, Shield, Zap, Check } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f0ea] font-sans antialiased selection:bg-[#e6c894] selection:text-[#09090b]">
      {/* Dynamic Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#09090b]/80 border-b border-white/10 py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span className="font-bold text-xl tracking-wider text-[#e6c894]">
            ${escapeHtml(config.title.split('—')[0].trim())}
          </span>
          <button className="px-5 py-2 rounded-lg bg-[#e6c894] text-[#09090b] font-semibold hover:opacity-90 transition">
            Inquire Atelier
          </button>
        </div>
      </header>

      {/* Main Sections */}
      <main>
        {/* Rendered Landing Page Sections based on ${config.title} */}
        ${config.sections.map(s => `\n        {/* Section: ${s.type} - ${s.title} */}`).join('')}
      </main>
    </div>
  );
}`;
}

export async function downloadZipBundle(config: LandingPageConfig) {
  const zip = new JSZip();

  const html = generateStandaloneHtml(config);
  const reactCode = generateReactTailwindCode(config);
  const schemaJson = JSON.stringify(config, null, 2);

  zip.file('index.html', html);
  zip.file('LandingPage.jsx', reactCode);
  zip.file('design-schema.json', schemaJson);
  zip.file('README.md', `# ${config.title}
Exported from HAMZARTISAN AI — Awwwards Landing Page Studio.

## Quick Start
1. Open \`index.html\` directly in any browser for single-file preview.
2. Import \`LandingPage.jsx\` into your Next.js or React application.
3. Import \`design-schema.json\` back into HAMZARTISAN AI to edit later!
`);

  const content = await zip.generateAsync({ type: 'blob' });
  const filename = `${config.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}-bundle.zip`;
  saveAs(content, filename);
}

function escapeHtml(str: string): string {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
