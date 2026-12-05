# HamzArtisan AI

![React](https://img.shields.io/badge/React-19-111111?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Vite%208-111111?style=flat-square&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind%20CSS-v4-111111?style=flat-square&logo=tailwindcss&logoColor=white)

An editorial landing-page generator and visual crafting studio built with React 19, TypeScript, Tailwind CSS v4, and Framer Motion—featuring live inline copy editing, responsive viewport previews, an offline algorithmic synthesizer, optional live AI generation (Gemini, OpenAI, OpenRouter), and standalone HTML/React/ZIP export.

---

## Features & Highlights

- **Atelier Canvas Studio**: Dark gallery studio UI with film-grain shader overlay, magnetic custom cursor, glassmorphism blur controls, and bezier grid overlays.
- **Dual Generative Engine**:
  - **Offline Algorithmic Synthesizer**: Generates structured copy, layout sections, imagery, and design tokens out of the box without an external API key.
  - **Live AI Integration**: Optional Gemini, OpenAI (GPT-4o), and OpenRouter (Claude 3.5) support.
- **Six Design Archetypes**: *Maison Atelier*, *Vortex Quantum*, *Sora Studio*, *Velour Audio*, *Solstice Botanicals*, and *Krypton Lab*.
- **Live Viewport & Inline Editor**: Switch between Desktop (`1440px`), Tablet (`768px`), and Mobile (`375px`), zoom `50%–150%`, reorder/toggle sections, and edit copy directly on the canvas.
- **Export Laboratory**: Export standalone single-file HTML/CSS, clean React + Tailwind components, JSON design schemas, or a packaged `.zip` archive via JSZip.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 8 (`@vitejs/plugin-react`)
- **Styling & FX**: Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion, Canvas Confetti, Lucide React
- **Export**: JSZip, FileSaver

---

## Getting Started

Requires **Node.js 18+** and **npm 9+**:

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

Build or lint:

```bash
npm run build
npm run lint
```

---

## Project Structure

```text
hamzartisan-ai/
├── src/
│   ├── components/
│   │   ├── canvas/
│   │   │   ├── sections/          # Hero, Features, Stats, Gallery, Pricing, Footer
│   │   │   └── CanvasContainer.tsx
│   │   ├── fx/                    # Custom Magnetic Cursor & Film Grain Shader
│   │   └── studio/                # Control Panel, Header, Export, Inline Editor
│   ├── data/archetypes.ts         # 6 editorial design presets
│   ├── services/
│   │   ├── aiEngine.ts            # Offline synthesizer & live LLM client
│   │   └── codeExporter.ts        # HTML, React & ZIP packager
│   ├── types/landingPage.ts
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```
