# William Jiang - Portfolio

![Portfolio Banner](./client/public/github-io.png)

A modern, tech-forward portfolio website showcasing my work as a Senior Full-Stack & AI Engineer. Built with cutting-edge technologies and featuring neural network-inspired design aesthetics.

🌐 **Live Site**: [williamjxj.github.io](https://williamjxj.github.io)

## ✨ Features

- **🎨 Neural Networks Design Theme** - Tech-forward minimalism with cyberpunk aesthetics
- **🌐 Perspective Hero Grid** - A tilted CSS wireframe grid with violet and green ambient glows
- **🖼️ Project Preview Cards** - Responsive project cards with README screenshots or matching portfolio artwork
- **⚡ Animated Statistics** - Dynamic counting animations for experience metrics
- **🤖 Featured AI Projects** - Showcase of agentic AI, RAG systems, and ML workflows
- **📱 Fully Responsive** - Optimized for all devices from mobile to desktop
- **🎭 Smooth Animations** - Powered by Framer Motion and GSAP
- **🌙 Dark Mode Native** - Deep charcoal background with electric cyan and purple accents
- **⚡ Lightning Fast** - Built with Vite for optimal performance

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS v4 + shadcn/ui components
- **Animations**: Framer Motion + GSAP
- **Routing**: Wouter (lightweight React router)

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Build**: esbuild

### UI Components
- Radix UI primitives
- Custom shadcn/ui components
- Lucide React icons

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or compatible runtime
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/williamjxj/williamjxj.github.io.git
cd williamjxj.github.io

# Install dependencies
pnpm install
# or
npm install
```

### Development

```bash
# Start the development server
pnpm dev
# or
npm run dev
```

The app will be available at `http://localhost:3000`

### Build for Production

```bash
# Build both client and server
pnpm build
# or
npm run build
```

### Preview Production Build

```bash
# Preview the production build
pnpm preview
# or
npm run preview
```

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server with hot reload |
| `pnpm build` | Build for production (client + server) |
| `pnpm start` | Start production server |
| `pnpm preview` | Preview production build locally |
| `pnpm check` | Type-check with TypeScript |
| `pnpm format` | Format code with Prettier |

## 📁 Project Structure

```
williamjxj.github.io/
├── client/                 # Frontend React application
│   ├── public/            # Static assets
│   │   ├── docs/          # Documents, interactive references + the /docs/ shell (index.html, docs-shell.*)
│   │   ├── github-io.png  # Portfolio banner
│   │   └── favicon.svg    # Site favicon
│   └── src/
│       ├── components/    # React components
│       │   ├── ui/        # shadcn/ui components
│       │   └── ...        # Custom components
│       ├── contexts/      # React contexts (Theme, etc.)
│       ├── hooks/         # Custom React hooks
│       │   └── useCountUp.ts  # Animated counting hook
│       ├── lib/           # Utility functions
│       ├── pages/         # Page components
│       │   ├── Home.tsx   # Main landing page
│       │   └── NotFound.tsx
│       └── ...
├── server/                # Backend Express server
│   └── index.ts           # Server entry point
├── shared/                # Shared constants & utilities
└── ...
```

## 📚 Documents & Interactive References

Published documents live in `client/public/docs/` and are served as static files. Keep each published document there once; the root `docs/` directory is for repository notes and documentation only. Shared browser scripts live in `client/public/js/`; the catalog generator and its test live in `scripts/` and `tests/`:

- `index.html` — the `/docs/` landing page that lists every document.
- `client/public/css/docs-shell.css` and `client/public/js/docs-shell.js` — the shared light navigation shell (home link, document
  menu, prev/next footer) injected into each page. The `DOCS` array at the top of `docs-shell.js`
  is the single source of truth for order, filenames and bilingual titles.
- Long-form `*.html` files — self-contained references (frontend animation, LLM workflow, RAG
  pipelines, GenAI multimedia). They link the shell with relative paths and use a light theme.
- `*.docx` — downloadable documents listed in the homepage and `/docs/` library.

The `/docs/` catalog and homepage `#documents` section use one searchable, filterable library with
pagination. Add a supported document to `client/public/docs/`, update `document-metadata.json` when
needed, and run `pnpm docs:catalog` to refresh its generated catalog. The docs shell list remains
curated in `client/public/js/docs-shell.js` for its menu and previous/next links.

## 🎨 Design Philosophy

This portfolio follows a **"Neural Networks" design theme** that combines:

- **Slate Surfaces**: Deep charcoal and blue-slate backgrounds with light-mode support
- **Brand Accents**: Violet, mint, and coral highlights
- **Geometric Detail**: Perspective grids, soft glows, and layered project artwork
- **Interactive Elements**: Responsive cards with image zoom, hover states, and scroll animations
- **Data Visualization**: Emphasis on technical credibility

The hero background uses a CSS perspective grid, tilted to create depth, with violet and green ambient light. The grid fades toward the edges so it adds texture without competing with the hero copy or showcase card.

Project cards pair locally optimized preview images with project summaries, technology tags, language indicators, and GitHub activity badges. Images use matching artwork from the selected-work portfolio or screenshots from each project's README.
For the component structure, image preparation, and steps to add or reuse a card, see the [project card implementation guide](docs/project-card-pattern.md).

## 🌟 Key Highlights

### Animated Statistics
Custom-built `useCountUp` hook that creates engaging number counting animations:
- Increments by 1 continuously until reaching target value
- Smooth viewport-triggered animations
- Fully responsive across all devices

### Featured Projects
- **AgenticOmni** - Enterprise document intelligence and RAG
- **AgenticAP** - AI-powered invoice processing and accounts payable automation
- **LianHuanAI** - Traditional Chinese comic generation
- **Images Hub** - Multi-provider image search and cloud gallery
- **AutoBidder** and **Face Swap POC** - AI proposal automation and image workflows

### Professional Experience
20+ years across:
- Enterprise AI/ML solutions
- Full-stack development
- Cloud architecture (AWS, GCP)
- Microservices & DevOps

## 📄 License

MIT License - feel free to use this as inspiration for your own portfolio!

## 🤝 Connect

- **GitHub**: [@williamjxj](https://github.com/williamjxj?tab=repositories)
- **LinkedIn**: [William Jiang](https://www.linkedin.com/in/william-jiang-226a7616/)
- **Website**: [Best IT Consulting](https://www.bestitconsulting.ca/)
- **Email**: Available on request

---

Built with ❤️ by William Jiang | Senior Full-Stack & AI Engineer
