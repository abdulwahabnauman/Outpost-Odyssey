# Outpost Odyssey 🚀
### Interactive Educational Space Survival & Resource Management Game
**NASA Space Apps Challenge 2026 — Junior Astronaut Mission Trainer**

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](#)
[![React](https://img.shields.io/badge/React-19.3-cyan)](#)
[![Vite](https://img.shields.io/badge/Vite-7.3-purple)](#)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8)](#)
[![Vitest](https://img.shields.io/badge/Tests-15%20Passing-emerald)](#)

---

## 🌌 Overview

**Outpost Odyssey** is an interactive browser-based educational space survival and strategy simulation game where players step into the role of Mission Commander establishing and sustaining humanity’s first permanent settlements on the Moon (Artemis Base Alpha at Shackleton Crater) and Mars (Ares Colony Prime at Jezero Crater).

Designed for children aged 7–12 as well as teenagers and adults, the application translates authentic aerospace engineering trade-offs into compelling gameplay:
- **Closed-Loop Life Support (ECLSS):** Electrolyzing recycled water into oxygen and scrubbing CO₂.
- **Power Balancing:** Generating power via photovoltaic arrays and buffering into cryogenic lithium-sulfur battery banks during the 14-day lunar night or Martian dust storms.
- **In-Situ Resource Utilization (ISRU):** Sintering regolith into radiation storm shelters and extracting ice.
- **NASA Open Data Integration:** Live space weather notifications (solar flares, coronal mass ejections, and geomagnetic storms) via NASA DONKI API alongside space biology findings from NASA OSDR.

---

## 🎮 Core Game Modes

1. **Campaign Mode (6 Missions):**
   - *Mission 1 — First Steps:* Establish the lunar foothold and sustain life support for 3 days.
   - *Mission 2 — Power Crisis:* Navigate a 5-day solar slump at Shackleton Crater without shedding critical ECLSS loads.
   - *Mission 3 — The Solar Threat:* Fortify regolith radiation storm shelters against an incoming coronal mass ejection.
   - *Mission 4 — Growing Tomorrow:* Arrive on Mars and balance hydroponic greenhouse irrigation against water recycling.
   - *Mission 5 — The Long Winter:* Weather an 8-sol global Martian dust storm with plunging temperatures.
   - *Mission 6 — Beyond Survival:* Achieve 100 scientific research points to prove permanent human habitability.
2. **Free Play Sandbox:** Custom expedition on the Moon or Mars with configurable difficulty (Easy, Normal, Hard) and duration (5, 10, 15, 20, 30 days).
3. **Challenge Mode:** Fast-paced crisis scenarios including *Solar Superstorm*, *Blackout at Jezero*, and *The Parched Moon*.
4. **Interactive Junior Astronaut Tutorial:** Step-by-step onboarding with Commander Maya Lin explaining life-support meters, facility construction, strategic directives, and daily simulation cycles.

---

## 🛠️ Technology Stack

- **Frontend Core:** React 19, TypeScript, Vite 7
- **Styling & UI:** Tailwind CSS, Lucide React Icons, Canvas Confetti
- **State Management:** Zustand with custom localStorage persistence & validation
- **Audio:** Web Audio API native synthesizer (procedural clicks, construction chimes, alarm sirens, victory fanfares)
- **NASA Integration:** Vercel serverless function (`/api/space-weather`) proxying NASA DONKI with caching and guaranteed offline fallback archive
- **Testing:** Vitest 3 test runner with simulation and scoring suites

---

## 📋 Prerequisites

- **Node.js:** v18.0.0 or later (v20+ recommended)
- **Package Manager:** `npm` or `pnpm`

---

## 🚀 Quick Start & Local Development

### 1. Clone the repository
```bash
git clone https://github.com/YourUsername/Outpost-Odyssey.git
cd Outpost-Odyssey
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables (Optional)
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Provide your NASA Open API key (from https://api.nasa.gov/):
```env
NASA_API_KEY=your_api_key_here
```
> *Note: If no API key is provided, the game automatically uses NASA's `DEMO_KEY` or transparently loads the authentic historical educational archive.*

### 4. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Running Automated Tests

Run the test suite (15 unit tests covering simulation formulas, scoring, persistence, events, and NASA data):
```bash
npm test
```

Watch mode for development:
```bash
npm run test:watch
```

---

## 📦 Production Build

Compile TypeScript and bundle optimized static assets:
```bash
npm run build
```
Output will be generated in `dist/`.

Preview the production build locally:
```bash
npm run preview
```

---

## ☁️ Vercel Deployment

Outpost Odyssey is pre-configured for one-click deployment on Vercel:

1. Push your repository to GitHub.
2. In the [Vercel Dashboard](https://vercel.com/new), import the repository.
3. Vercel automatically detects the Vite configuration:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. In **Project Settings -> Environment Variables**, add:
   - `NASA_API_KEY`: *(Optional)* Your NASA API key
5. Deploy! Both the single-page application and the `/api/space-weather` serverless function will be active immediately.

---

## 🔬 Scientific Data Attribution

- **Heliophysics Data:** NASA Space Weather Database Of Notifications, Knowledge, Information (DONKI) — Community Coordinated Modeling Center (CCMC) at NASA GSFC.
- **Space Biology Findings:** NASA Open Science Data Repository (OSDR) — Studies OSD-379, OSD-120, OSD-473, OSD-254, and OSD-514.
- **Planetary Surface Exploration:** NASA Artemis Program & NASA Mars 2020 Perseverance Mission.

---

## 📜 Educational Disclaimer

Space weather event observations and biological experiment summaries represent authentic scientific research. In-game hazard levels, resource formulas, and health numbers are educational gameplay approximations designed to teach systemic balance and engineering trade-offs.

---

*Outpost Odyssey — Your Mission. Your Choices. Their Survival.*
