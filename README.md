# FinSweet - SaaS & Community Platform

A modern, responsive SaaS and Community website built with Nuxt 3, Tailwind CSS, and Nuxt UI.

## Features

- 🚀 Built with Nuxt 3
- 🎨 Tailwind CSS for styling
- 🧩 Nuxt UI components
- 📱 Fully responsive design
- ⚡ Fast and optimized
- 🎯 Call-to-action ready
- 🔒 Production-ready structure

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
fin-sweet/
├── assets/
│   └── css/
│       └── main.css          # Global styles
├── components/
│   ├── TheNavigation.vue     # Navigation bar
│   ├── TheFooter.vue         # Footer component
│   ├── HeroSection.vue       # Hero section
│   ├── FeaturesSection.vue   # Features showcase
│   ├── PricingSection.vue    # Pricing plans
│   ├── CommunitySection.vue  # Community/testimonials
│   └── CTASection.vue        # Call-to-action section
├── layouts/
│   └── default.vue           # Default layout
├── pages/
│   └── index.vue             # Home page
├── nuxt.config.ts            # Nuxt configuration
├── tailwind.config.js        # Tailwind configuration
└── package.json              # Dependencies
```

## Build for Production

```bash
npm run build
```

The output will be in the `.output` directory.

## Generate Static Site

```bash
npm run generate
```

## Customization

- Update colors in `tailwind.config.js`
- Modify components in the `components/` directory
- Add new pages in the `pages/` directory
- Customize styles in `assets/css/main.css`

## License

MIT


