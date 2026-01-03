# Implementation Plan

- [x] 1. Project Setup and Configuration




  - [ ] 1.1 Initialize Next.js 14+ project with TypeScript, Tailwind CSS, and App Router
    - Create Next.js project with `create-next-app`
    - Configure TypeScript strict mode
    - Set up Tailwind CSS with custom theme colors


    - Configure next.config.js with `output: 'export'` for static deployment
    - _Requirements: 1.1, 1.3, 1.6_
  - [x] 1.2 Configure fonts and install dependencies


    - Set up next/font with Space Grotesk and Inter
    - Install framer-motion, lucide-react
    - Configure font variables in Tailwind




    - _Requirements: 1.1, 1.5_
  - [ ] 1.3 Create base layout and global styles
    - Create app/layout.tsx with fonts, metadata, and JSON-LD
    - Set up global CSS with color variables, noise texture, and base styles
    - Create utility functions (cn helper)
    - _Requirements: 13.1, 13.5, 18.3_





- [ ] 2. Centralized Data Architecture
  - [ ] 2.1 Create profile data file with TypeScript interfaces
    - Define all interfaces: ProfileData, Project, Service, Experience, SkillGroup, Testimonial


    - Populate with Sumit's actual data from resume
    - Include all projects: EduMeet, DiGilex AI, Skeo-Trace, Health Tracking, MelomV, VaultX
    - _Requirements: 2.1, 2.2_


  - [ ]* 2.2 Write property tests for data structure validation
    - **Property 1: Data File Completeness**


    - **Property 2: Project Slug Uniqueness**
    - **Validates: Requirements 2.1, 2.3**



- [x] 3. Core UI Components




  - [ ] 3.1 Create SlantedCard component with 3D hover effects
    - Implement CSS perspective transforms
    - Add hover animations with glow border
    - Support reduced motion preference


    - _Requirements: 6.3, 13.3, 14.4_
  - [ ] 3.2 Create Button component with microinteractions
    - Primary and secondary variants
    - Press and glow effects


    - Keyboard accessible with focus states
    - _Requirements: 14.3, 16.1_
  - [x] 3.3 Create Toast component for notifications




    - Animated entry/exit with Framer Motion
    - Auto-dismiss after timeout
    - _Requirements: 10.3_
  - [ ] 3.4 Create useReducedMotion hook
    - Check prefers-reduced-motion media query
    - Return boolean for conditional animations
    - _Requirements: 4.4, 14.4, 16.4_


  - [ ] 3.5 Create useToast hook for toast state management
    - Show/hide toast with message
    - Auto-dismiss functionality
    - _Requirements: 10.3_

- [ ] 4. Layout Components
  - [x] 4.1 Create Preloader with signature animation


    - SVG signature with stroke-dashoffset animation
    - Animated gradient background with noise
    - 1.8s duration with smooth fade out
    - Reduced motion fallback
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_
  - [x] 4.2 Create Navbar with mobile menu


    - Sticky header with backdrop blur
    - Desktop navigation links
    - Mobile hamburger with animated drawer
    - Download Resume CTA button
    - _Requirements: 3.4, 3.5, 14.2_
  - [ ] 4.3 Create Footer component
    - Social links (GitHub, LinkedIn)


    - Copyright text
    - Back to top button
    - _Requirements: 10.2_

- [ ] 5. Home Page Sections
  - [x] 5.1 Create Hero section with 2.5D parallax visual


    - Split layout with headline/subheadline left
    - Floating layered cards with parallax on right
    - Primary and secondary CTAs


    - Trust bar with stats chips
    - _Requirements: 5.1, 5.2, 5.3, 5.5, 5.6_
  - [ ]* 5.2 Write property test for featured projects count
    - **Property 4: Featured Projects Count**

    - **Validates: Requirements 6.1**
  - [ ] 5.3 Create FeaturedProjects section
    - Grid of 3-4 SlantedCards




    - Project name, one-liner, outcomes, tags
    - Link to case study pages
    - View all work button




    - _Requirements: 6.1, 6.2, 6.4, 6.5_
  - [ ]* 5.4 Write property test for project card data
    - **Property 5: Project Card Data Completeness**
    - **Validates: Requirements 6.2**
  - [ ] 5.5 Create Services section
    - 4 service cards with icons
    - Non-technical descriptions




    - Deliverables lists
    - _Requirements: 7.1, 7.2, 7.3_
  - [ ]* 5.6 Write property test for service data structure
    - **Property 6: Service Data Structure**
    - **Validates: Requirements 7.2**
  - [ ] 5.7 Create Experience timeline section
    - Vertical timeline layout
    - Company, role, dates, bullets
    - Result chips for metrics
    - _Requirements: 8.1, 8.2, 8.3_
  - [ ]* 5.8 Write property tests for experience data
    - **Property 7: Experience Data Structure**
    - **Property 8: Experience Results Rendering**
    - **Validates: Requirements 8.1, 8.2**




  - [ ] 5.9 Create Skills section with grouped pills
    - 4 category groups
    - 6-10 skills per group as pills


    - Minimal readable layout
    - _Requirements: 9.1, 9.2, 9.3_


  - [ ]* 5.10 Write property test for skills group size
    - **Property 9: Skills Group Size**


    - **Validates: Requirements 9.2**
  - [x] 5.11 Create OpenSource section




    - GitHub contributions display
    - OSS roles and recognitions


    - Developer tools cards (VaultX)
    - _Requirements: 20.1, 20.2, 20.3_


  - [ ] 5.12 Create Contact section
    - Large headline CTA




    - Email copy button with toast
    - Social links


    - mailto: form fallback
    - _Requirements: 10.1, 10.2, 10.3, 10.4_



- [ ] 6. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 7. Home Page Assembly




  - [ ] 7.1 Create home page with all sections
    - Assemble all sections in correct order
    - Add scroll reveal animations


    - Configure page metadata
    - _Requirements: 5.1, 14.1, 18.1, 18.2_

- [ ] 8. Work Index Page
  - [ ] 8.1 Create Work index page with filters and search
    - Display all projects in slanted card grid
    - Category filter buttons (AI/ML, Full-Stack, Security, Blockchain, IoT)
    - Search input for title/tags filtering
    - Client-side filtering state
    - _Requirements: 11.1, 11.2, 11.3, 11.4_
  - [ ]* 8.2 Write property test for work index completeness
    - **Property 10: Work Index Completeness**
    - **Validates: Requirements 11.1**

- [ ] 9. Case Study Pages
  - [ ] 9.1 Create case study page template with generateStaticParams
    - Hero banner with title, one-liner, role, timeline, tech stack
    - Problem and Solution sections
    - Architecture diagram/flow
    - Key features list
    - Results with metrics
    - Gallery grid
    - Links (GitHub, live, video)
    - Next project navigation
    - generateMetadata for SEO
    - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.5, 12.6, 12.7, 12.8_
  - [ ]* 9.2 Write property tests for case study data
    - **Property 3: Static Params Generation**
    - **Property 11: Case Study Data Completeness**
    - **Property 12: Case Study Gallery and Links**
    - **Validates: Requirements 3.6, 12.1, 12.2, 12.4, 12.5, 12.7**

- [ ] 10. Additional Pages
  - [ ] 10.1 Create About page
    - Story and background section
    - Experience timeline component
    - Skills section component
    - _Requirements: 19.1, 19.2, 19.3_
  - [ ] 10.2 Create Writing page (Coming Soon)
    - Coming soon placeholder
    - Styled consistently with site
    - _Requirements: 3.1_
  - [ ] 10.3 Create Contact page
    - Full contact section
    - Additional contact information
    - _Requirements: 10.1, 10.2_
  - [ ] 10.4 Create not-found page
    - Custom 404 design
    - Navigation back to home
    - _Requirements: 3.3_

- [ ] 11. Assets and Polish
  - [ ] 11.1 Create signature SVG for preloader
    - Handwriting-style signature path
    - Optimized for stroke animation
    - _Requirements: 4.1, 4.2_
  - [ ] 11.2 Create placeholder project images
    - Gradient backgrounds with project titles
    - Consistent aspect ratios
    - _Requirements: 12.4_
  - [ ] 11.3 Create OG image placeholder
    - Portfolio branding
    - Proper dimensions for social sharing
    - _Requirements: 18.4_

- [ ] 12. Performance and Accessibility
  - [ ] 12.1 Implement lazy loading for heavy components
    - Dynamic import for 3D components if added
    - Image lazy loading with next/image
    - _Requirements: 15.2, 15.3, 15.4_
  - [ ] 12.2 Add ARIA labels and keyboard navigation
    - Focus states for all interactive elements
    - ARIA labels for buttons and links
    - Skip to content link
    - _Requirements: 16.1, 16.2_
  - [ ] 12.3 Verify responsive design across breakpoints
    - Mobile layout optimization
    - Tablet adaptations
    - Desktop full layout
    - Ultrawide max-width constraints
    - _Requirements: 17.1, 17.2, 17.3, 17.4_

- [ ] 13. Documentation
  - [ ] 13.1 Create README with setup and deployment instructions
    - Install and run commands
    - Build for production
    - Cloudflare Pages deployment steps
    - Content customization guide
    - _Requirements: 1.2, 1.3_

- [ ] 14. Final Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
