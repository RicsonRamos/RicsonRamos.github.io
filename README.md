# Ricson Ramos | Data Scientist & Analytics Engineer Web Portfolio

A high-performance, minimalist, and dynamic web portfolio built for executive recruitment and business storytelling. Designed to translate complex data science and engineering systems into measurable business solutions (ROI, retention, operational reliability). Live at: **[ricsonramos.github.io](https://ricsonramos.github.io)**

## Features

- **High Performance**: Sub-100ms load times with zero-bloat dependencies, defer-loaded scripts, and WebP images.
- **Dark and Light Theme**: Fluid theme switching with zero flash of unstyled content (Zero-FOUC) and persistent state across all pages.
- **Multilingual Support**: Real-time Portuguese (pt-BR) and English (EN) switching across main page and interactive case studies.
- **Executive Case Studies**: Interactive storytelling with timeline phases, 3D cards, metrics, and architecture deep dives.
- **Fully Responsive**: Mobile-first design optimized for devices from compact smartphones (375px) to ultra-wide displays.
- **Zero Heavy Frameworks**: Pure Vanilla JavaScript and modern CSS custom properties for 60fps transitions and minimal memory footprint.

## Tech Stack

- **Core**: HTML5, Vanilla JavaScript (ES6+), Modern CSS3
- **Animations**: GSAP (GreenSock Animation Platform)
- **Architecture**: Modular Case Study Engine, CSS Custom Properties Design System

## Quick Start

### 1. Clone the Repository
```bash
git clone git@github.com:RicsonRamos/RicsonRamos.github.io.git
cd RicsonRamos.github.io
```

### 2. Local Development
Run a local static server to test themes and language switching:

```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

## Project Structure

```bash
├── assets/
│   ├── css/
│   │   ├── main.css          # Design system, themes (dark/light), typography, navbar
│   │   ├── storytelling.css  # Case study layout, interactive phases, canvas
│   │   └── 404.css
│   ├── js/
│   │   ├── data.js           # Bilingual data catalog (pt-BR & EN)
│   │   ├── core.js           # Shared navigation, theme & language controller
│   │   └── pages/
│   │       ├── home.js       # Homepage rendering and filter tabs
│   │       └── case-study.js # Multilingual case study engine
│   └── images/               # Optimized WebP visual assets
├── projetos/                 # Individual case study deep dives
│   ├── spacex/
│   ├── churn/
│   ├── olist-data-platform/
│   ├── sales-forecasting/
│   ├── macropulse/
│   ├── obsidian-ai/
│   ├── automation-saas/
│   └── smtp/
├── index.html                # Main executive portfolio
├── about.html                # Journey & technical philosophy
└── 404.html                  # Custom animated error page
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Maintained by [Ricson Ramos](https://github.com/RicsonRamos)
