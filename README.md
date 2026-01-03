# Sumit Kumar Das - Portfolio

A premium "Product Studio" developer portfolio built with Next.js 14+, TypeScript, Tailwind CSS, and Framer Motion. Designed to be instantly understandable by non-technical audiences while still impressing engineers.

## Features

- 🎨 Premium dark theme with electric cyan accent
- ✨ Slanted card design with 3D hover effects
- 🚀 Apple/Vercel-level motion design
- 📱 Mobile-first responsive layout
- ♿ Full accessibility compliance
- 🔍 SEO optimized with meta tags and JSON-LD
- ⚡ Static export for Cloudflare Pages deployment

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/skdas20/portfolio.git
cd portfolio

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
# Build for production
npm run build
```

This generates a static export in the `out` directory.

## Deployment to Cloudflare Pages

### Option 1: Git Integration

1. Push your code to GitHub/GitLab
2. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Create a new project and connect your repository
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Node.js version**: 18
5. Deploy!

### Option 2: Direct Upload

1. Build the project locally: `npm run build`
2. Go to Cloudflare Pages dashboard
3. Create a new project with "Direct Upload"
4. Upload the `out` folder
5. Deploy!

## Customization

### Content

All content is centralized in `src/data/profile.ts`. Edit this file to update:

- Personal information (name, email, socials)
- Stats (GitHub contributions, LeetCode, etc.)
- Projects (featured and all)
- Services
- Experience timeline
- Skills
- Testimonials
- Open source contributions

### Styling

- **Colors**: Edit `tailwind.config.ts` to change the color palette
- **Fonts**: Modify font imports in `app/layout.tsx`
- **Global styles**: Update `app/globals.css`

### Adding Projects

Add new projects to the `projectsData` array in `src/data/profile.ts`:

```typescript
{
  slug: 'project-slug',
  title: 'Project Title',
  oneLiner: 'Brief description',
  category: 'ai-ml', // ai-ml | full-stack | security | blockchain | iot
  tags: ['React', 'Node.js'],
  // ... other fields
}
```

### Adding Resume

Place your resume PDF at `public/resume.pdf`.

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with fonts & metadata
│   ├── page.tsx           # Home page
│   ├── work/              # Work pages
│   ├── about/             # About page
│   ├── writing/           # Writing page
│   ├── contact/           # Contact page
│   └── not-found.tsx      # 404 page
├── src/
│   ├── components/
│   │   ├── layout/        # Navbar, Footer, Preloader
│   │   ├── sections/      # Page sections
│   │   └── ui/            # Reusable UI components
│   ├── data/
│   │   └── profile.ts     # All content data
│   ├── hooks/             # Custom React hooks
│   └── lib/               # Utilities
├── public/                # Static assets
└── tailwind.config.ts     # Tailwind configuration
```

## Performance

- Lighthouse score target: 95+ (desktop)
- Lazy-loaded animations
- Optimized fonts with next/font
- Static export for fast loading

## Accessibility

- Keyboard navigable
- ARIA labels on interactive elements
- Reduced motion support
- Good color contrast

## License

MIT License - feel free to use this as a template for your own portfolio!

## Author

**Sumit Kumar Das**
- GitHub: [@skdas20](https://github.com/skdas20)
- LinkedIn: [sumitkumardas-ai](https://linkedin.com/in/sumitkumardas-ai)
- Email: skdas5405@gmail.com
