# Requirements Document

## Introduction

This document specifies the requirements for a premium "Product Studio" developer portfolio website for Sumit Kumar Das. The portfolio is designed to be instantly understandable by non-technical audiences while still impressing engineers. It combines the aesthetics of a modern startup product site with a high-end case study gallery, built with Next.js 14+ (App Router) + TypeScript, deployable as a static site to Cloudflare Pages.

## Glossary

- **Portfolio**: The complete web application showcasing Sumit Kumar Das's work and skills
- **Case Study**: A detailed project page explaining problem, solution, architecture, and results
- **Preloader**: An animated loading screen shown before the main site content
- **Slanted Card**: A UI component with slight rotation and 3D tilt effects on hover
- **LCP (Largest Contentful Paint)**: A Core Web Vital measuring loading performance
- **Reduced Motion**: User preference to minimize animations for accessibility
- **Data File**: A centralized TypeScript file (src/data/profile.ts) containing all site content
- **Trust Bar**: A section displaying credibility indicators and statistics
- **SFU (Selective Forwarding Unit)**: WebRTC architecture for video routing
- **App Router**: Next.js 13+ routing system using the /app directory with file-based routing
- **Server Components**: React components that render on the server by default in Next.js App Router
- **Client Components**: React components marked with "use client" that run in the browser

## Requirements

### Requirement 1: Project Setup and Configuration

**User Story:** As a developer, I want a properly configured Next.js 14+ (App Router) + TypeScript project with all dependencies, so that I can develop and deploy the portfolio efficiently.

#### Acceptance Criteria

1. WHEN the project is initialized THEN the System SHALL include Next.js 14+, React 18+, TypeScript, Tailwind CSS, Framer Motion, and lucide-react as dependencies
2. WHEN the developer runs `npm install && npm run dev` THEN the System SHALL start a development server without errors
3. WHEN the developer runs `npm run build` THEN the System SHALL produce a static export suitable for Cloudflare Pages deployment using `output: 'export'` in next.config.js
4. WHEN the project is built THEN the System SHALL generate all routes as static HTML using Next.js static generation
5. WHEN fonts are configured THEN the System SHALL use next/font to include "Space Grotesk" for headings and "Inter" for body text with font optimization
6. WHEN the App Router is configured THEN the System SHALL use the /app directory structure with file-based routing (page.tsx, layout.tsx)

### Requirement 2: Centralized Data Architecture

**User Story:** As a content editor, I want all portfolio content in a single data file, so that I can update information without modifying component code.

#### Acceptance Criteria

1. WHEN the data file (src/data/profile.ts) is created THEN the System SHALL export a typed object containing personal info, stats, featured projects, all projects, experience timeline, services, grouped skills, and testimonials
2. WHEN any page renders content THEN the System SHALL read from the centralized data file rather than hardcoded values
3. WHEN project data includes a slug THEN the System SHALL use that slug for routing to case study pages
4. WHEN stats are displayed THEN the System SHALL render values from the data file for GitHub contributions, LeetCode count, and other metrics

### Requirement 3: Routing and Navigation

**User Story:** As a visitor, I want to navigate between different sections of the portfolio, so that I can explore work, about, and contact information.

#### Acceptance Criteria

1. WHEN the application loads THEN the System SHALL provide routes using Next.js App Router for "/" (Home), "/work" (Work Index), "/work/[slug]" (Case Study), "/about" (About), "/writing" (Writing), and "/contact" (Contact)
2. WHEN a user clicks a navigation link THEN the System SHALL navigate to the corresponding route using Next.js Link component without full page reload
3. WHEN a user visits a non-existent route THEN the System SHALL display a custom not-found.tsx page with navigation back to home
4. WHEN the navbar is rendered THEN the System SHALL display links to Work, About, Open Source, Writing, Contact, and a "Download Resume" CTA button
5. WHEN viewing on mobile THEN the System SHALL display a hamburger menu that opens an animated drawer with navigation links
6. WHEN routes are generated THEN the System SHALL use generateStaticParams for dynamic [slug] routes to enable static export

### Requirement 4: Preloader Animation

**User Story:** As a visitor, I want to see an elegant loading animation when the site first loads, so that I have a premium first impression.

#### Acceptance Criteria

1. WHEN the site initially loads THEN the System SHALL display a preloader with an animated signature "Sumit Kumar Das"
2. WHEN the preloader animates THEN the System SHALL use SVG stroke-dashoffset animation to simulate handwriting over approximately 1.8 seconds
3. WHEN the preloader completes THEN the System SHALL fade smoothly into the main site content
4. WHEN the user has prefers-reduced-motion enabled THEN the System SHALL skip the stroke animation and fade quickly instead
5. WHEN the preloader displays THEN the System SHALL show a subtle animated gradient background with faint noise texture

### Requirement 5: Hero Section

**User Story:** As a visitor, I want to immediately understand what Sumit does and be impressed by the visual presentation, so that I can decide to explore further.

#### Acceptance Criteria

1. WHEN the hero section renders THEN the System SHALL display a clear headline and subheadline in plain English describing product engineering focus
2. WHEN the hero section renders THEN the System SHALL display primary ("View Case Studies") and secondary ("Contact") call-to-action buttons
3. WHEN the hero section renders THEN the System SHALL display a premium 2.5D/3D visual with floating product tiles or layered parallax
4. IF 3D visuals are used THEN the System SHALL lazy-load the Three.js components to avoid blocking LCP
5. WHEN the hero section renders THEN the System SHALL display a trust bar with credibility chips showing internship roles and contribution stats from the data file
6. WHEN the user moves their mouse over the 3D visual THEN the System SHALL apply subtle parallax movement

### Requirement 6: Featured Case Studies Section

**User Story:** As a visitor, I want to see highlighted projects with clear outcomes, so that I can understand the impact of Sumit's work.

#### Acceptance Criteria

1. WHEN the featured case studies section renders THEN the System SHALL display 3-4 project cards in slanted premium style
2. WHEN a project card renders THEN the System SHALL display project name, one-line description, 2-3 outcome bullets, and technology tags
3. WHEN a user hovers over a project card THEN the System SHALL apply 3D tilt effect with glow border using CSS perspective
4. WHEN a user clicks a project card THEN the System SHALL navigate to the corresponding case study page (/work/:slug)
5. WHEN the section renders THEN the System SHALL include a "View all work" button linking to /work

### Requirement 7: Services Section

**User Story:** As a potential client, I want to understand what services Sumit offers in plain language, so that I can determine if he can help with my project.

#### Acceptance Criteria

1. WHEN the services section renders THEN the System SHALL display 4 service cards: MVPs & Startups, Full-stack Apps, AI Features, and Security & Reliability
2. WHEN a service card renders THEN the System SHALL display "What you get" description and "Typical deliverables" list
3. WHEN service content is displayed THEN the System SHALL use non-technical language understandable by business stakeholders

### Requirement 8: Experience Timeline

**User Story:** As a recruiter or client, I want to see Sumit's work history with impact metrics, so that I can evaluate his experience.

#### Acceptance Criteria

1. WHEN the experience timeline renders THEN the System SHALL display a vertical timeline with company, role, dates, and 1-2 impact bullets
2. WHEN experience entries include metrics THEN the System SHALL display them as "Result" chips (e.g., TTI improvement, MTTR reduction)
3. WHEN timeline content is displayed THEN the System SHALL use human-readable language avoiding heavy jargon

### Requirement 9: Skills Section

**User Story:** As a technical evaluator, I want to see Sumit's skills organized by category, so that I can quickly assess technical capabilities.

#### Acceptance Criteria

1. WHEN the skills section renders THEN the System SHALL display 4 groups: Languages, Frontend/Backend, Databases/DevOps, and AI/ML + Security
2. WHEN skill groups render THEN the System SHALL display 6-10 items per group as minimal readable pills
3. WHEN skills are displayed THEN the System SHALL read from the grouped skills in the data file

### Requirement 10: Contact Section

**User Story:** As a potential client or recruiter, I want to easily contact Sumit, so that I can discuss opportunities.

#### Acceptance Criteria

1. WHEN the contact section renders THEN the System SHALL display a prominent headline "Let's build something impressive"
2. WHEN the contact section renders THEN the System SHALL display an email button and social links (GitHub, LinkedIn)
3. WHEN a user clicks the email copy button THEN the System SHALL copy the email to clipboard and display a "Copied!" toast notification
4. WHEN the contact form is submitted THEN the System SHALL use mailto: fallback since no backend is required

### Requirement 11: Work Index Page

**User Story:** As a visitor, I want to browse all projects with filtering options, so that I can find relevant work examples.

#### Acceptance Criteria

1. WHEN the /work page renders THEN the System SHALL display all projects from the data file in slanted card style
2. WHEN filter buttons are clicked THEN the System SHALL filter projects by category (AI/ML, Full-Stack, Security, Blockchain, IoT) using client-side state
3. WHEN text is entered in the search bar THEN the System SHALL filter projects by title and tags
4. WHEN a project card is clicked THEN the System SHALL navigate to /work/[slug] using Next.js Link component

### Requirement 12: Case Study Page Template

**User Story:** As a visitor, I want to see detailed case studies that look like premium product pages, so that I can understand the depth of each project.

#### Acceptance Criteria

1. WHEN a case study page renders THEN the System SHALL display a hero banner with title, one-liner, role, timeline, and tech stack
2. WHEN a case study page renders THEN the System SHALL display Problem, Solution, Architecture, Key Features, and Results sections
3. WHEN the architecture section renders THEN the System SHALL display a clean inline SVG diagram or styled flow layout
4. WHEN a case study page renders THEN the System SHALL display a gallery section with screenshot placeholders
5. WHEN a case study page renders THEN the System SHALL display links to GitHub, live demo, or video if available
6. WHEN a case study page renders THEN the System SHALL display "Next project" navigation
7. WHEN the case study route is built THEN the System SHALL use generateStaticParams to pre-render all project slugs for static export
8. WHEN metadata is needed THEN the System SHALL use generateMetadata to provide dynamic title and description per case study

### Requirement 13: Visual Design System

**User Story:** As a visitor, I want a cohesive premium dark theme throughout the site, so that the portfolio feels professional and polished.

#### Acceptance Criteria

1. WHEN the site renders THEN the System SHALL use a deep charcoal/midnight background (not pure black)
2. WHEN accent colors are used THEN the System SHALL use ONE primary accent color (electric cyan OR premium violet) sparingly
3. WHEN cards render THEN the System SHALL apply slanted angle styling with subtle 3D tilt on hover using CSS perspective
4. WHEN borders are rendered THEN the System SHALL use thin hairline borders with slight gradient and soft shadows
5. WHEN the background renders THEN the System SHALL include subtle grain/noise overlay and soft radial gradients behind key sections

### Requirement 14: Animation and Motion

**User Story:** As a visitor, I want smooth, professional animations that enhance the experience, so that the site feels modern and polished.

#### Acceptance Criteria

1. WHEN sections scroll into view THEN the System SHALL animate them with Framer Motion reveal effects
2. WHEN the navbar appears THEN the System SHALL apply fade/slide animation
3. WHEN buttons are interacted with THEN the System SHALL apply press and glow microinteractions
4. WHEN the user has prefers-reduced-motion enabled THEN the System SHALL disable parallax and heavy transforms
5. WHEN animations play THEN the System SHALL feel smooth and confident, matching Apple/Vercel quality standards

### Requirement 15: Performance

**User Story:** As a visitor, I want the site to load quickly and perform well, so that I have a smooth browsing experience.

#### Acceptance Criteria

1. WHEN the site is audited with Lighthouse THEN the System SHALL score 95+ on desktop
2. WHEN heavy assets load THEN the System SHALL lazy-load them to minimize layout shift
3. WHEN 3D components are used THEN the System SHALL lazy-load them and not block LCP
4. WHEN images are displayed THEN the System SHALL use optimized formats and appropriate sizing

### Requirement 16: Accessibility

**User Story:** As a visitor with accessibility needs, I want to navigate and use the site effectively, so that I can access all content.

#### Acceptance Criteria

1. WHEN interactive elements are rendered THEN the System SHALL be keyboard navigable
2. WHEN interactive elements are rendered THEN the System SHALL include appropriate ARIA labels
3. WHEN colors are used THEN the System SHALL maintain good contrast ratios for readability
4. WHEN the user has prefers-reduced-motion enabled THEN the System SHALL respect this preference

### Requirement 17: Responsive Design

**User Story:** As a visitor on any device, I want the site to look perfect, so that I can browse on mobile, tablet, desktop, or ultrawide screens.

#### Acceptance Criteria

1. WHEN the site is viewed on mobile THEN the System SHALL display a mobile-optimized layout
2. WHEN the site is viewed on tablet THEN the System SHALL adapt the layout appropriately
3. WHEN the site is viewed on desktop THEN the System SHALL display the full desktop layout
4. WHEN the site is viewed on ultrawide screens THEN the System SHALL constrain content width appropriately

### Requirement 18: SEO and Meta Tags

**User Story:** As a site owner, I want proper SEO configuration, so that the portfolio is discoverable and shareable.

#### Acceptance Criteria

1. WHEN any page renders THEN the System SHALL include proper title and description using Next.js Metadata API (metadata export or generateMetadata)
2. WHEN any page renders THEN the System SHALL include Open Graph and Twitter card meta tags via the Metadata API
3. WHEN the site is indexed THEN the System SHALL include structured data (Person) as JSON-LD using a script tag in the root layout
4. WHEN images are used for OG THEN the System SHALL reference static images in /public/og.png

### Requirement 19: About Page

**User Story:** As a visitor, I want to learn about Sumit's story and background, so that I can understand who I might work with.

#### Acceptance Criteria

1. WHEN the /about page renders THEN the System SHALL display Sumit's story and background
2. WHEN the /about page renders THEN the System SHALL display the experience timeline
3. WHEN the /about page renders THEN the System SHALL display grouped skills

### Requirement 20: Open Source Section

**User Story:** As a technical evaluator, I want to see Sumit's open source contributions, so that I can assess community involvement.

#### Acceptance Criteria

1. WHEN the open source section renders THEN the System SHALL display GitHub contributions information with link (no API calls)
2. WHEN the open source section renders THEN the System SHALL display OSS roles and recognitions (e.g., Hacktoberfest)
3. WHEN developer tools are available THEN the System SHALL display them as cards (e.g., Rust tools)
