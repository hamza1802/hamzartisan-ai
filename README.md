# 🏛️ HAMZARTISAN AI — Awwwards-Grade Editorial Landing Page Crafting Studio

> **Artisan AI Studio** is an architectural landing page generator and crafting environment inspired by the world's finest award-winning digital experiences on [Awwwards.com](https://www.awwwards.com/). Built for visionaries, design studios, and high-growth brands who demand artistic luxury, fluid micro-interactions, and sculptural web geometry over generic tech templates.

---

## ✨ Features & Highlights

- 🎨 **Artistic Atelier UI**: An immersive gallery dark mode studio featuring grain canvas noise, fluid magnetic custom cursors, glassmorphism blur control, bezier grid overlays, and high-contrast typography matrix.
- ⚡ **Artisan Generative Engine**:
  - **Offline Algorithmic Synthesizer**: Generates contextually relevant copywriting, section arrangements, Unsplash photography, and design tokens out of the box without needing an external API key.
  - **Live AI Model Integration**: Optional support for **Google Gemini**, **OpenAI (GPT-4o)**, and **OpenRouter (Claude 3.5)** for live AI-driven content generation.
- 🏆 **Awwwards Hall of Fame Archetypes**:
  1. **Maison Atelier** *(Haute Couture Architecture & Spatial Design)*
  2. **Vortex Quantum** *(Cyber-Surrealist DeepTech AI Engine)*
  3. **Sora Studio** *(Scandinavian Minimalist Brand & Motion Agency)*
  4. **Velour Audio** *(Luxury Audiophile Hardware & Planar Acoustics)*
  5. **Solstice Botanicals** *(Bio-Cellular Organic Luxury Skincare)*
  6. **Krypton Lab** *(Neo-Brutalist Web3 & On-Chain Digital Artifacts)*
- 🛠️ **Live Viewport & Canvas Controls**:
  - Desktop (1440px), Tablet (768px), and Mobile (375px) responsive previews.
  - Dynamic canvas zoom (50% to 150%) and grid alignment toggle.
  - **Inline Live Copy Editor**: Click any text, heading, or CTA on the live canvas to edit text instantly in real-time.
  - **Section Reordering & Crafting**: Drag, toggle, add, or remove sections (Hero, Bento Features, Stats Telemetry, Gallery Showcase, Testimonials, Pricing Matrix, CTAs, and Atelier Footer).
- 📦 **Export Laboratory**:
  - **Standalone HTML/CSS**: 100% self-contained single-file HTML with embedded Google Fonts, dark gallery styling, grain noise SVG filter, and responsive CSS.
  - **React + Tailwind**: Componentized clean React code ready to drop into Next.js or Vite projects.
  - **JSON Design Schema**: Save and load full design configurations.
  - **One-Click `.ZIP` Download**: Downloads all files packaged together using JSZip.

---

## 🛠️ Technology Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8 + @tailwindcss/vite
- **Styling**: Tailwind CSS v4 + Vanilla CSS Design Tokens
- **Icons**: Lucide React
- **FX & Motion**: Framer Motion, Canvas Confetti, Custom SVG Noise Shaders
- **Packaging & Export**: JSZip, FileSaver

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher (Tested on Node.js v22.14.0)
- **npm**: v9.0.0 or higher

### Installation & Local Development

1. **Clone or Navigate to the directory**:
   ```bash
   cd C:\Users\Administrator\Documents\projegen\hamzartisan-ai
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start the Atelier Dev Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build Production Bundle**:
   ```bash
   npm run build
   ```

---

## 📐 Architecture Overview

```
hamzartisan-ai/
├── src/
│   ├── components/
│   │   ├── canvas/
│   │   │   ├── sections/        # Hero, Features, Stats, Gallery, Pricing, etc.
│   │   │   └── CanvasContainer.tsx # Live Viewport, Zoom & Grid canvas
│   │   ├── fx/                  # Custom Magnetic Cursor & Film Grain Shader
│   │   └── studio/              # Control Panel, Header, Export, API Key & Inline Editor
│   ├── data/
│   │   └── archetypes.ts        # 6 Awwwards-grade design presets
│   ├── services/
│   │   ├── aiEngine.ts          # Algorithmic Synthesizer & Gemini/OpenAI API handler
│   │   └── codeExporter.ts      # Standalone HTML, React & ZIP packager
│   ├── types/
│   │   └── landingPage.ts       # Design tokens, palette & section TypeScript interfaces
│   ├── App.tsx                  # Main Studio Shell
│   ├── main.tsx                 # Entrypoint
│   └── index.css                # Atelier design system & custom CSS utilities
├── index.html                   # HTML template with Google Fonts preloads
├── package.json
└── vite.config.ts
```

---

## 📜 License & Accreditation
Designed & Engineered by **HamzArtisan AI Studio**. Inspired by award-winning visual craftsmanship.
