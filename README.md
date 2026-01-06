# BlueBuck Research Services - Unified Website

A modern, production-ready website for BlueBuck Research Services built with React, TypeScript, Vite, and TailwindCSS.

## 🚀 Features

- **Centralized Routing** - React Router v7 with lazy loading for optimal performance
- **Responsive Design** - Mobile-first approach with beautiful dark mode
- **Clean Architecture** - Well-organized folder structure with clear separation of concerns
- **Reusable Components** - Shared layouts and UI components
- **Type Safety** - Full TypeScript support with comprehensive type definitions
- **Modern Styling** - TailwindCSS with custom design system

## 📁 Project Structure

```
src/
├── components/        # Reusable UI components (future)
├── constants/         # Application constants and data
│   ├── index.ts       # Navigation, company info, shared constants
│   ├── aimlServices.ts   # AI/ML services page data
│   ├── blog.ts        # Blog page data
│   ├── careers.ts     # Careers page data
│   └── caseStudies.ts # Case studies page data
├── layouts/           # Shared layout components
│   ├── Header.tsx     # Navigation header
│   ├── Footer.tsx     # Site footer
│   ├── MainLayout.tsx # Main page wrapper
│   └── index.ts       # Barrel export
├── pages/             # Route-based page components
│   ├── Home/          # Landing page (/)
│   ├── About/         # About page (/about)
│   ├── Services/      # Services overview (/services)
│   │   ├── AIML/      # AI/ML services (/services/ai-ml)
│   │   └── DataEngineering/ # Data Engineering (/services/data-engineering)
│   ├── CaseStudies/   # Case studies (/case-studies)
│   ├── Blog/          # Blog (/blog)
│   ├── Careers/       # Careers (/careers)
│   ├── Contact/       # Contact form (/contact)
│   └── NotFound/      # 404 page
├── routes/            # Central routing configuration
│   └── index.tsx      # Route definitions with lazy loading
├── styles/            # Global styles
│   └── globals.css    # TailwindCSS + custom utilities
├── types/             # TypeScript type definitions
│   └── index.ts       # Shared types and interfaces
├── utils/             # Helper functions
│   └── index.ts       # Utility functions
├── App.tsx            # Root app component
└── main.tsx           # Entry point
```

## 🛣️ Routes

| Path | Page | Description |
|------|------|-------------|
| `/` | Home | Landing page with hero, services, and CTA |
| `/about` | About | Company story, mission, values, and team |
| `/services` | Services | Services overview |
| `/services/ai-ml` | AI/ML Services | Detailed AI/ML service page |
| `/services/data-engineering` | Data Engineering | Detailed data engineering page |
| `/case-studies` | Case Studies | Project portfolio with filtering |
| `/blog` | Blog | Engineering insights and articles |
| `/careers` | Careers | Job openings and company culture |
| `/contact` | Contact | Contact form and company info |

## 🎨 Design System

### Colors
- **Primary**: Indigo (#6366f1)
- **Background (Dark)**: Slate 950 (#020617)
- **Surface (Dark)**: Slate 900 (#0f172a)
- **Text (Dark)**: Slate 200 (#e2e8f0)

### Typography
- **Font**: Plus Jakarta Sans
- **Weights**: 300-800

### Component Classes
- `.btn-primary` - Primary action button
- `.btn-secondary` - Secondary action button
- `.btn-outline` - Outlined button
- `.card` - Card container
- `.card-hover` - Interactive card with hover effects
- `.badge` - Status/category badge
- `.input` / `.textarea` - Form inputs
- `.section` - Page section with padding
- `.container-custom` - Centered container

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js 20+ 
- npm or yarn

### Installation

```bash
# Navigate to the project
cd bluebuck-unified

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on http://localhost:3000 |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## 📦 Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite 6
- **Routing**: React Router 7
- **Styling**: TailwindCSS 3
- **Icons**: Lucide React
- **Language**: TypeScript 5.8

## 🔧 Configuration Files

- `vite.config.ts` - Vite configuration with path aliases
- `tailwind.config.js` - TailwindCSS theme customization
- `tsconfig.json` - TypeScript configuration with path aliases
- `postcss.config.js` - PostCSS configuration

## 📝 Notes

This project unifies the following previously separate sections:
1. Home (bluebuck-research-services-home)
2. About Us (bluebuck-research-services-About-us)
3. Case Studies (bluebuck-research-services)
4. Services (bluebuck-research-services)
5. Contact (bluebuck-research-services---contact)
6. Careers (bluebuck-research-careers)
7. Header (bluebuck-research-header)
8. Footer (bluebuck-footer)
9. Blog (bluebuck-research-blog)
10. AI Research (bluebuck-ai-research)
11. Data Engineering (bluebuck-research---data-engineering)

## 📄 License

© 2024 BlueBuck Research Services. All rights reserved.
