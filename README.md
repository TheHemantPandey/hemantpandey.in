<div align="center">
  <img src="public/android-chrome-192x192.png" alt="Hemant Pandey Logo" width="96" height="96" />

  <h1>Hemant Pandey — Developer Portfolio</h1>

  <p>
    <strong>A modern, interactive, and production-ready Full Stack Developer portfolio built with React, Vite, Tailwind CSS v4, Framer Motion, and an integrated multi-provider AI Portfolio Assistant.</strong>
  </p>

  <p>
    <a href="https://hemantpandey.in" target="_blank">
      <img src="https://img.shields.io/badge/Live%20Site-hemantpandey.in-090a0f?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Site" />
    </a>
    <a href="https://github.com/TheHemantPandey/hemantpandey.in" target="_blank">
      <img src="https://img.shields.io/badge/GitHub-TheHemantPandey-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
    </a>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 7" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  </p>

  <p>
    <a href="#-screenshots">Screenshots</a> •
    <a href="#-features">Features</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-project-structure">Project Structure</a> •
    <a href="#-clone--customize-for-your-own-portfolio">Clone & Customize</a> •
    <a href="#-license--attribution">License & Attribution</a>
  </p>
</div>

<br />

<div align="center">
  <img src="public/project/portfolio-hemantpandey.png" alt="Hemant Pandey Portfolio Hero Preview" width="100%" />
</div>

---

## 📸 Screenshots

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/projects-showcase.jpg" alt="Featured Projects Showcase" width="100%" />
      <br />
      <sub><strong>Featured Projects Showcase</strong> — Slotly &amp; Mission100 Hospital</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/ai-assistant-contact.jpg" alt="Contact Form & AI Portfolio Assistant" width="100%" />
      <br />
      <sub><strong>Contact &amp; AI Assistant</strong> — EmailJS Form + Multi-Provider Chatbot</sub>
    </td>
  </tr>
</table>

---

## 📖 Overview

This repository contains the source code for **[hemantpandey.in](https://hemantpandey.in)** — the personal portfolio website of **Hemant Pandey**, Full Stack Developer.

Designed with a sleek dark aesthetic, smooth micro-interactions, and modular data files, it showcases projects, skills, education, services, credentials, and includes a built-in AI assistant that answers visitor questions using structured portfolio context.

---

## ✨ Features

- **Modern Dark UI & Motion**: Built with **Tailwind CSS v4** and **Framer Motion** featuring a custom animated preloader (`LoadingScreen`), custom cursor (`CustomCursor`), scroll progress indicator (`ScrollIndicator`), and smooth page transitions.
- **Complete Portfolio Sections**:
  - `Hero` — Introduction, role, and quick actions
  - `Education` — Academic background
  - `Skills` — Categorized tech stack with an animated `LogoLoop` marquee
  - `Services` — Offerings and capabilities
  - `Projects` — Filterable/interactive project showcase with dedicated `/project/:id` case-study pages (`ProjectDetails`)
  - `Process` — Development workflow
  - `CredentialsPreview` & `/profile` — Certifications and extended profile/resume view
  - `Contact` — Interactive contact form powered by **EmailJS** with toast notifications (`react-hot-toast`)
- **AI Portfolio Assistant (`BotWidget` + `/api/chat`)**:
  - Built-in floating chat widget powered by a serverless API endpoint (`api/chat.js`) that runs seamlessly in both local Vite dev mode (`devChatApiPlugin`) and production serverless environments (e.g., Vercel).
  - Supports **OpenRouter**, **Groq**, **Google Gemini**, and **OpenAI** with automatic fallback, plus a deterministic context-based fallback if no LLM API key is provided.
- **SEO & Rich Metadata**:
  - Per-route dynamic `<head>` management via `react-helmet-async`
  - Open Graph, Twitter/X Cards, canonical URLs, Schema.org JSON-LD (`WebSite` + `Person`), `robots.txt`, `sitemap.xml`, and `site.webmanifest`.
- **Privacy-Preserving Analytics (Optional)**:
  - Ready-to-use integrations for **Google Analytics 4 (GA4)** and **Microsoft Clarity** via environment variables, with graceful silent fallback when omitted.
- **Dedicated Error & Fallback Routes**:
  - `/unavailable` (`ServiceUnavailable`) and `*` (`NotFound`) pages.

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Core** | React 19, Vite 7, React Router DOM 7 |
| **Styling & Animation** | Tailwind CSS v4 (`@tailwindcss/postcss`), Framer Motion 12 |
| **Icons & UI** | Lucide React, Tabler Icons (`@tabler/icons-react`), React Icons, React Hot Toast, React Markdown |
| **AI & Serverless** | Custom `/api/chat` serverless handler (OpenRouter / Groq / Gemini / OpenAI) |
| **Contact & Analytics** | EmailJS (`@emailjs/browser`), Google Analytics 4, Microsoft Clarity |
| **SEO** | `react-helmet-async`, Schema.org JSON-LD, Sitemap & Web Manifest |

---

## 📁 Project Structure

```text
hemantpandey.in/
├── api/
│   └── chat.js                 # Serverless AI chatbot handler (multi-provider + fallback)
├── docs/
│   └── screenshots/            # README showcase screenshots
├── public/
│   ├── project/                # Project preview screenshots
│   ├── favicon.ico / *.png     # App icons & web manifest assets
│   ├── resume.pdf              # Resume PDF
│   ├── robots.txt              # Search engine crawl rules
│   ├── sitemap.xml             # XML sitemap
│   └── site.webmanifest        # PWA / web app manifest
├── src/
│   ├── assets/                 # Profile images (dp.png, dpp.png)
│   ├── components/             # UI sections & pages (Hero, Projects, BotWidget, Contact, etc.)
│   ├── context/                # ThemeContext
│   ├── hooks/                  # Custom hooks (useTheme)
│   ├── utils/
│   │   ├── analytics.js        # GA4 & Microsoft Clarity helper
│   │   └── portfolioContext.js # Context builder for the AI chatbot
│   ├── App.jsx                 # Routes, SEO JSON-LD, preloader & layout
│   ├── main.jsx                # App entry point
│   ├── personalData.js         # Personal info, socials, skills, certificates
│   └── projectsData.js         # Projects list & case study details
├── .env.example                # Environment variable template
├── index.html                  # Base HTML & fallback meta tags
├── package.json                # Dependencies & scripts
└── vite.config.js              # Vite config + local /api/chat dev middleware
```

---

## 🚀 Clone & Customize for Your Own Portfolio

Anyone is welcome to clone this repository and use it as a template to build their own personal portfolio (with proper credit — see [License & Attribution](#-license--attribution)).

### 1. Clone the Repository

```bash
git clone https://github.com/TheHemantPandey/hemantpandey.in.git my-portfolio
cd my-portfolio
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy `.env.example` to `.env` and fill in the keys you want to use (all are optional — the site runs without them):

```bash
cp .env.example .env
```

```env
# Analytics Configuration (Optional)
VITE_GA4_MEASUREMENT_ID=
VITE_CLARITY_PROJECT_ID=

# EmailJS Configuration (Contact Form)
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=

# AI Chatbot Provider API Keys (Optional Serverless Keys - add at least one for live LLM replies)
# GROQ_API_KEY=
# GEMINI_API_KEY=
# OPENROUTER_API_KEY=
# OPENAI_API_KEY=
```

### 4. Personalize Your Content

Update the following files with your own details:

1. **`src/personalData.js`** — Update `personalInfo` (name, role, email, phone, social links, bio), `skills`, and `certificates`.
2. **`src/projectsData.js`** — Replace the `projects` array with your own projects and case studies.
3. **`src/utils/portfolioContext.js`** — Update the structured context used by the AI assistant (`BotWidget`).
4. **Assets (`src/assets/` & `public/`)**:
   - Replace `src/assets/dp.png` and `src/assets/dpp.png` with your profile photos.
   - Add your project screenshots in `public/project/`.
   - Replace `public/resume.pdf` with your own resume.
   - Update favicons (`public/favicon*`, `public/apple-touch-icon.png`, `public/android-chrome-*.png`) and `public/site.webmanifest`.
5. **SEO & Metadata (`index.html`, `src/App.jsx`, `public/sitemap.xml`, `public/robots.txt`)**:
   - Update `<title>`, meta descriptions, canonical URLs, Open Graph/Twitter tags, JSON-LD schema, and your Google Search Console verification token.

### 5. Run Locally

```bash
npm run dev
```

Other available scripts:

```bash
npm run build     # Build for production
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

### 6. Deploy

This project is ready to deploy on **Vercel** (recommended, as `api/chat.js` works out-of-the-box as a Vercel Serverless Function) or any modern static/serverless host:

1. Push your customized repo to GitHub.
2. Import the project in Vercel.
3. Add your `.env` variables in the Vercel Dashboard → **Settings → Environment Variables**.
4. Deploy!

---

## 📜 License & Attribution

**Copyright © 2026 Hemant Pandey ([@TheHemantPandey](https://github.com/TheHemantPandey)). All Rights Reserved.**

I own the license and copyright to this portfolio source code and design.

**You are free to clone, fork, and customize this repository to build your own personal portfolio website**, provided that you **give proper credit to me as the original creator** by mentioning my name and linking to my original work in your repository `README.md` or website footer:

> *Portfolio template originally created by [Hemant Pandey](https://hemantpandey.in) ([@TheHemantPandey](https://github.com/TheHemantPandey)).*

Please also ensure you replace all personal data, images, resume, and project screenshots with your own before publishing.

---

<div align="center">
  Made with ❤️ by <a href="https://hemantpandey.in">Hemant Pandey</a>
</div>
