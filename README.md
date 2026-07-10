# ✨ FitWise AI — Virtual Try-On & Personal Fashion Stylist

> India's first AI-powered fashion platform that lets you see yourself *before* you shop.

![FitWise AI](https://img.shields.io/badge/Built_With-Next.js_16-black?style=for-the-badge&logo=nextdotjs)
![TailwindCSS](https://img.shields.io/badge/Styled_With-Tailwind_CSS_4-38B2AC?style=for-the-badge&logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?style=for-the-badge&logo=typescript)

---

## 🎯 What is FitWise AI?

FitWise AI solves one of the biggest pain points in online shopping: **"How will this outfit look on ME?"**

Instead of showing clothes on professional models, FitWise uses your own uploaded full-body image to generate AI-powered virtual try-ons, complete with:

- 🧠 **AI Body Scanner** — 16-point landmark detection for body shape analysis
- 👗 **Virtual Try-On** — See outfits overlaid on YOUR photo using SVG garment layering
- 📊 **Price Comparison** — Real-time aggregated pricing from Amazon, Myntra, Ajio, Flipkart & Meesho
- ⚡ **AI Stylist** — Weather-smart, body-aware outfit recommendations
- 🎭 **4K Virtual Runway** — Interactive cinematic catwalk with animated walking avatar & sparkle effects
- 🎀 **Pinterest Lookbook** — Curated collection masonry grid with 3D hover transformations

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/fitwise-ai.git
cd fitwise-ai/frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 🌐 Deploy to Vercel

The fastest way to deploy FitWise AI:

1. Push this repository to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Set the **Root Directory** to `frontend`
5. Click **Deploy** ✨

> Vercel auto-detects Next.js and configures everything for you.

---

## 📁 Project Structure

```
frontend/
├── public/
│   └── images/                  # Generated fashion model assets
│       ├── empress_blazer_model.png
│       ├── anarkali_kurta_model.png
│       ├── linen_trousers_model.png
│       └── runway_cinematic.png
├── src/
│   └── app/
│       ├── globals.css          # Design system, animations, effects
│       ├── layout.tsx           # Root layout with nav & footer
│       ├── page.tsx             # Landing page with runway & lookbook
│       ├── components/
│       │   └── FooterSignature.tsx
│       ├── onboarding/
│       │   └── page.tsx         # AI onboarding questionnaire
│       ├── dashboard/
│       │   └── page.tsx         # Scanner, try-on, stylist portal
│       └── api/                 # Consolidated API routes
│           ├── auth/profile/
│           ├── ai/analyze-body/
│           ├── ai/try-on/
│           ├── compare/compare-prices/
│           └── stylist/
│               ├── recommendations/
│               ├── weather-suggestions/
│               └── mix-match/
├── package.json
├── tsconfig.json
├── next.config.ts
└── tailwind.config.js (if applicable)
```

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 + Custom CSS |
| Icons | Lucide React |
| Fonts | Outfit + Playfair Display (Google Fonts) |
| Animations | CSS Keyframes, Canvas API, SVG |
| Deployment | Vercel (recommended) |

---

## 🎨 Design Philosophy

> **Pinterest + Apple + Zara + Dior + Notion + OpenAI**

- Glassmorphism UI panels with frosted glass effects
- Rose gold + gold luxury color palette
- 3D card tilt transformations on hover
- Cinematic 4K runway backdrop with animated walking SVG avatar
- Canvas-based gold sparkle particle system
- Spotlight beam sweep CTAs
- Cursor-tracking ambient glow orbs

---

## 👩‍💻 Credits

**Developed and Engineered by [Sanjeevani Dubey](https://github.com/sanjeevani-dubey)**

© 2026 FitWise AI Technologies Private Limited. All rights reserved.

---

## 📄 License

This project is proprietary software. All rights reserved.
