# Design Document

## Overview

This document outlines the technical design for Sumit Kumar Das's premium "Product Studio" developer portfolio. The portfolio is built with Next.js 14+ (App Router), TypeScript, Tailwind CSS, and Framer Motion, designed to be instantly understandable by non-technical audiences while impressing engineers. It deploys as a static site to Cloudflare Pages.

### Design Goals
- Premium dark theme with electric cyan accent
- Slanted card design system with 3D hover effects
- Apple/Vercel-level motion design
- Mobile-first responsive layout
- Lighthouse 95+ performance score
- Full accessibility compliance

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Next.js App Router                        │
├─────────────────────────────────────────────────────────────────┤
│  /app                                                            │
│  ├── layout.tsx (Root layout + fonts + metadata)                │
│  ├── page.tsx (Home)                                            │
│  ├── work/                                                       │
│  │   ├── page.tsx (Work Index)                                  │
│  │   └── [slug]/page.tsx (Case Study)                           │
│  ├── about/page.tsx                                             │
│  ├── writing/page.tsx                                           │
│  ├── contact/page.tsx                                           │
│  └── not-found.tsx                                              │
├─────────────────────────────────────────────────────────────────┤
│  /src                                                            │
│  ├── components/                                                 │
│  │   ├── layout/ (Navbar, Footer, Preloader)                    │
│  │   ├── sections/ (Hero, FeaturedWork, Services, etc.)         │
│  │   ├── ui/ (SlantedCard, Button, Toast, etc.)                 │
│  │   └── three/ (3D components - lazy loaded)                   │
│  ├── data/profile.ts (Centralized content)                      │
│  ├── hooks/ (useReducedMotion, useToast, etc.)                  │
│  └── lib/ (utils, cn helper)                                    │
├─────────────────────────────────────────────────────────────────┤
│  /public                                                         │
│  ├── signature.svg                                              │
│  ├── og.png                                                     │
│  ├── resume.pdf                                                 │
│  └── projects/ (placeholder images)                             │
└─────────────────────────────────────────────────────────────────┘
```

## Components and Interfaces

### Core Layout Components

#### 1. Preloader
```typescript
interface PreloaderProps {
  onComplete: () => void;
}
```
- SVG signature animation using stroke-dashoffset
- Duration: 1.8s with ease-out timing
- Respects prefers-reduced-motion
- Animated gradient background with noise texture

#### 2. Navbar
```typescript
interface NavItem {
  label: string;
  href: string;
}
```
- Sticky positioning with backdrop blur
- Logo: "SKD" monogram
- Desktop: horizontal links + CTA button
- Mobile: hamburger with animated drawer (Framer Motion)
- Active link highlighting

#### 3. Footer
- Social links (GitHub, LinkedIn)
- Copyright text
- Back to top button

### Section Components

#### 4. Hero Section
```typescript
interface HeroProps {
  headline: string;
  subheadline: string;
  stats: Stat[];
}
```
- Split layout: content left, 3D visual right
- 2.5D layered parallax with floating cards
- Trust bar with credibility chips
- Primary/Secondary CTAs

#### 5. SlantedCard (Reusable)
```typescript
interface SlantedCardProps {
  children: React.ReactNode;
  className?: string;
  tiltDegree?: number;
  glowColor?: string;
}
```
- CSS perspective transform
- Default rotation: -2deg
- Hover: straighten + 3D tilt + glow border
- Smooth transitions

#### 6. FeaturedProjects
```typescript
interface Project {
  slug: string;
  title: string;
  oneLiner: string;
  outcomes: string[];
  tags: string[];
  image: string;
  category: string;
}
```
- Grid of 3-4 SlantedCards
- Project preview with outcomes
- Link to case study page

#### 7. Services
```typescript
interface Service {
  title: string;
  description: string;
  deliverables: string[];
  icon: string;
}
```
- 4 service cards in grid
- Non-technical language
- Icon + title + description + deliverables list

#### 8. ExperienceTimeline
```typescript
interface Experience {
  company: string;
  role: string;
  dates: string;
  location?: string;
  bullets: string[];
  results?: string[];
}
```
- Vertical timeline with alternating sides (desktop)
- Single column on mobile
- Result chips for metrics

#### 9. Skills
```typescript
interface SkillGroup {
  category: string;
  skills: string[];
}
```
- 4 grouped sections
- Pill-style tags
- Minimal, readable layout

#### 10. Contact
```typescript
interface ContactProps {
  email: string;
  socials: Social[];
}
```
- Large headline CTA
- Email copy button with toast
- Social links
- mailto: fallback form

### Page Components

#### 11. WorkIndex
- Filter buttons by category
- Search input
- Grid of project cards
- Client-side filtering

#### 12. CaseStudy
```typescript
interface CaseStudyData {
  slug: string;
  title: string;
  oneLiner: string;
  role: string;
  timeline: string;
  techStack: string[];
  problem: string;
  solution: string;
  architecture: string; // SVG or description
  features: string[];
  results: string[];
  gallery: string[];
  links: { github?: string; live?: string; video?: string };
}
```
- Hero banner with metadata
- Problem/Solution sections
- Architecture diagram
- Key features list
- Results with metrics
- Gallery grid
- Next project navigation

## Data Models

### src/data/profile.ts

```typescript
export interface ProfileData {
  personal: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    headline: string;
    subheadline: string;
    socials: {
      github: string;
      linkedin: string;
    };
  };
  stats: {
    label: string;
    value: string;
  }[];
  featuredProjects: Project[];
  projects: Project[];
  services: Service[];
  experience: Experience[];
  skills: SkillGroup[];
  testimonials: Testimonial[];
  openSource: {
    contributions: string;
    roles: string[];
    tools: { name: string; description: string }[];
  };
}

export interface Project {
  slug: string;
  title: string;
  oneLiner: string;
  description: string;
  category: string;
  tags: string[];
  image: string;
  outcomes: string[];
  role: string;
  timeline: string;
  techStack: string[];
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  results: string[];
  gallery: string[];
  links: {
    github?: string;
    live?: string;
    video?: string;
  };
}

export interface Service {
  title: string;
  description: string;
  deliverables: string[];
  icon: string;
}

export interface Experience {
  company: string;
  role: string;
  dates: string;
  location?: string;
  bullets: string[];
  results?: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar?: string;
}
```



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

Based on the prework analysis, the following properties can be verified through property-based testing:

### Property 1: Data File Completeness
*For any* valid profile data export, the object SHALL contain all required top-level fields: personal, stats, featuredProjects, projects, services, experience, skills, testimonials, and openSource.
**Validates: Requirements 2.1**

### Property 2: Project Slug Uniqueness
*For any* collection of projects in the data file, all slugs SHALL be unique strings that can be used as URL path segments.
**Validates: Requirements 2.3**

### Property 3: Static Params Generation
*For any* project in the projects array, generateStaticParams SHALL return a params object containing that project's slug.
**Validates: Requirements 3.6, 12.7**

### Property 4: Featured Projects Count
*For any* render of the featured projects section, the number of displayed projects SHALL be between 3 and 4 inclusive.
**Validates: Requirements 6.1**

### Property 5: Project Card Data Completeness
*For any* project rendered as a card, the project object SHALL contain non-empty values for title, oneLiner, outcomes (array with at least 2 items), and tags (array with at least 1 item).
**Validates: Requirements 6.2**

### Property 6: Service Data Structure
*For any* service in the services array, the service object SHALL contain non-empty title, description, and deliverables (array with at least 1 item).
**Validates: Requirements 7.2**

### Property 7: Experience Data Structure
*For any* experience entry in the experience array, the entry SHALL contain non-empty company, role, dates, and bullets (array with at least 1 item).
**Validates: Requirements 8.1**

### Property 8: Experience Results Rendering
*For any* experience entry with a non-empty results array, all result strings SHALL be rendered as chips.
**Validates: Requirements 8.2**

### Property 9: Skills Group Size
*For any* skill group in the skills array, the skills array within SHALL contain between 6 and 10 items inclusive.
**Validates: Requirements 9.2**

### Property 10: Work Index Completeness
*For any* render of the /work page, all projects from the data file SHALL be displayed.
**Validates: Requirements 11.1**

### Property 11: Case Study Data Completeness
*For any* case study page, the project data SHALL contain non-empty values for title, oneLiner, role, timeline, techStack, problem, solution, features, and results.
**Validates: Requirements 12.1, 12.2**

### Property 12: Case Study Gallery and Links
*For any* case study page, the project data SHALL contain a gallery array and a links object.
**Validates: Requirements 12.4, 12.5**

## Error Handling

### Data Validation
- TypeScript interfaces enforce data structure at compile time
- Runtime validation for required fields before rendering
- Graceful fallbacks for optional fields (empty arrays, undefined links)

### Route Handling
- Custom not-found.tsx for 404 errors
- generateStaticParams ensures all valid routes are pre-rendered
- Invalid slugs redirect to 404

### Animation Fallbacks
- useReducedMotion hook checks prefers-reduced-motion
- All animations have CSS fallbacks
- 3D components have 2D fallback if WebGL unavailable

### Image Handling
- next/image with fallback placeholder
- Blur placeholder for loading states
- Alt text required for all images

## Testing Strategy

### Dual Testing Approach

This project uses both unit testing and property-based testing for comprehensive coverage:

#### Unit Tests (Vitest)
- Component rendering tests
- Hook behavior tests
- Utility function tests
- Specific edge cases and error conditions

#### Property-Based Tests (fast-check)
- Data structure validation
- Route generation verification
- Content completeness checks
- Universal properties across all data

### Testing Framework Configuration

**Library**: Vitest + @testing-library/react + fast-check

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['**/*.test.ts', '**/*.test.tsx'],
  },
})
```

### Property Test Configuration
- Minimum 100 iterations per property test
- Each test tagged with: `**Feature: product-studio-portfolio, Property {number}: {property_text}**`

### Test File Structure
```
/src
├── __tests__/
│   ├── data.test.ts (Property tests for data validation)
│   ├── routes.test.ts (Property tests for route generation)
│   └── components/
│       ├── SlantedCard.test.tsx
│       ├── Navbar.test.tsx
│       └── ...
```

## Visual Design Specifications

### Color Palette
```css
:root {
  --bg-primary: #0a0a0f;      /* Deep charcoal */
  --bg-secondary: #12121a;    /* Slightly lighter */
  --bg-card: #1a1a24;         /* Card background */
  --accent: #00d4ff;          /* Electric cyan */
  --accent-glow: rgba(0, 212, 255, 0.2);
  --text-primary: #ffffff;
  --text-secondary: #a0a0b0;
  --border: rgba(255, 255, 255, 0.08);
  --border-gradient: linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.02));
}
```

### Typography Scale
```css
/* Headings - Space Grotesk */
h1: 4rem / 1.1 / -0.02em
h2: 2.5rem / 1.2 / -0.01em
h3: 1.5rem / 1.3 / 0
h4: 1.25rem / 1.4 / 0

/* Body - Inter */
body: 1rem / 1.6 / 0
small: 0.875rem / 1.5 / 0
```

### Slanted Card CSS
```css
.slanted-card {
  transform: rotate(-2deg);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  perspective: 1000px;
}

.slanted-card:hover {
  transform: rotate(0deg) translateY(-4px) rotateX(2deg) rotateY(-2deg);
  box-shadow: 0 20px 40px rgba(0, 212, 255, 0.15);
  border-color: var(--accent);
}
```

### Animation Timing
- Page transitions: 0.3s ease-out
- Card hover: 0.3s cubic-bezier(0.4, 0, 0.2, 1)
- Scroll reveal: 0.6s ease-out with stagger
- Preloader signature: 1.8s ease-out
- Button press: 0.15s ease-in-out

### Responsive Breakpoints
```css
/* Mobile first */
sm: 640px   /* Large phones */
md: 768px   /* Tablets */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
2xl: 1536px /* Ultrawide */
```

## File Structure

```
portfolio/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── not-found.tsx
│   ├── work/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── about/
│   │   └── page.tsx
│   ├── writing/
│   │   └── page.tsx
│   └── contact/
│       └── page.tsx
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Preloader.tsx
│   │   │   └── MobileMenu.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── FeaturedProjects.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── OpenSource.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   └── Contact.tsx
│   │   ├── ui/
│   │   │   ├── SlantedCard.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Toast.tsx
│   │   │   ├── FilterButton.tsx
│   │   │   ├── SearchInput.tsx
│   │   │   ├── TrustBar.tsx
│   │   │   └── ResultChip.tsx
│   │   └── three/
│   │       └── HeroScene.tsx (lazy loaded)
│   ├── data/
│   │   └── profile.ts
│   ├── hooks/
│   │   ├── useReducedMotion.ts
│   │   ├── useToast.ts
│   │   └── useScrollReveal.ts
│   ├── lib/
│   │   ├── utils.ts
│   │   └── cn.ts
│   └── __tests__/
│       ├── data.test.ts
│       └── routes.test.ts
├── public/
│   ├── signature.svg
│   ├── og.png
│   ├── resume.pdf
│   └── projects/
│       ├── edumeet.png
│       ├── digilex.png
│       ├── skeo-trace.png
│       └── health-tracking.png
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
├── package.json
└── README.md
```
