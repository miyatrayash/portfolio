# Yash Miyatra - Portfolio Website

A modern, dark-themed developer portfolio built with Next.js 15, TypeScript, and Tailwind CSS. Features a terminal-inspired aesthetic with glassmorphism cards and smooth animations.

![Portfolio Preview](public/og-image.png)

## 🚀 Features

- **Dark Developer Aesthetic**: Deep charcoal background with electric cyan and warm amber accents
- **Responsive Design**: Fully optimized for all screen sizes
- **Particle Background**: Interactive constellation effect (respects `prefers-reduced-motion`)
- **Glassmorphism UI**: Modern glass-effect cards with subtle blur
- **Terminal Elements**: Code-style displays and terminal prompts
- **Smooth Animations**: Framer Motion powered transitions
- **SEO Optimized**: Full metadata, sitemap, and robots.txt
- **Accessibility First**: Proper focus states, keyboard navigation, and ARIA labels
- **Static Generation**: Pre-rendered pages for fast load times

## 📋 Pages

- `/` - Homepage with all sections
- `/projects` - Filterable projects gallery
- `/projects/[slug]` - Individual project case studies

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Deployment | Vercel (recommended) |

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx         # Root layout with fonts & metadata
│   ├── page.tsx           # Homepage
│   ├── not-found.tsx      # 404 page
│   ├── sitemap.ts         # Dynamic sitemap
│   ├── robots.ts          # Robots.txt
│   ├── globals.css        # Global styles & theme tokens
│   └── projects/
│       ├── page.tsx       # Projects index
│       └── [slug]/page.tsx # Case study template
├── components/
│   ├── Navbar.tsx         # Sticky navigation
│   ├── Hero.tsx           # Hero section with particles
│   ├── Highlights.tsx     # Stats/proof strip
│   ├── About.tsx          # About section with terminal card
│   ├── Skills.tsx         # Skills grid by category
│   ├── Experience.tsx     # Timeline component
│   ├── FeaturedProjects.tsx # Featured projects grid
│   ├── Contact.tsx        # Contact form
│   ├── Footer.tsx         # Site footer
│   └── ui/                # Reusable UI components
├── lib/
│   ├── data.ts            # Resume & project data
│   └── utils.ts           # Utility functions
└── types/
    └── index.ts           # TypeScript definitions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/miyatrayash/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
npm start
```

## ⚙️ Configuration

### Update Personal Info

Edit `lib/data.ts` to update:
- Personal information
- Skills
- Work experience
- Projects
- Social links

### Contact Form

The contact form uses Formspree. To enable:

1. Create a free account at [Formspree](https://formspree.io)
2. Create a new form
3. Replace `YOUR_FORM_ID` in `components/Contact.tsx` with your form ID:

```typescript
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
```

### Resume

Place your resume PDF at `public/resume.pdf`

### Fonts

Fonts are loaded via `next/font/google`:
- **Headings**: Space Grotesk
- **Body**: Inter
- **Code**: JetBrains Mono

### Colors

Theme colors are defined in `app/globals.css`:

```css
:root {
  --accent-cyan: #00d9ff;
  --accent-amber: #ffb800;
  --background: #0a0d14;
  /* ... more colors */
}
```

## 🌐 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/miyatrayash/portfolio)

1. Push to GitHub
2. Import in Vercel
3. Deploy

### Other Platforms

The site is fully static and can be deployed to:
- Netlify
- GitHub Pages
- Railway
- Cloudflare Pages

## 📊 Performance

Target Lighthouse scores:
- Performance: > 90
- Accessibility: > 95
- Best Practices: > 95
- SEO: > 95

## 📝 License

MIT License - feel free to use this template for your own portfolio!

## 🙏 Acknowledgments

- Design inspired by modern developer portfolios
- Icons by [Lucide](https://lucide.dev)
- Fonts from [Google Fonts](https://fonts.google.com)

---

Built with ❤️ by [Yash Miyatra](https://linkedin.com/in/miyatrayash)
