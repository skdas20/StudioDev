// TypeScript interfaces for profile data

export interface Social {
  platform: string
  url: string
  icon: string
}

export interface Stat {
  label: string
  value: string
}

export interface Project {
  slug: string
  title: string
  oneLiner: string
  description: string
  category: 'ai-ml' | 'full-stack' | 'security' | 'blockchain' | 'iot'
  tags: string[]
  image: string
  outcomes: string[]
  role: string
  timeline: string
  techStack: string[]
  problem: string
  solution: string
  architecture: string
  features: string[]
  results: string[]
  gallery: string[]
  links: {
    github?: string
    live?: string
    video?: string
  }
}

export interface Service {
  title: string
  description: string
  deliverables: string[]
  icon: string
}

export interface Experience {
  company: string
  role: string
  dates: string
  location?: string
  bullets: string[]
  results?: string[]
}

export interface SkillGroup {
  category: string
  skills: string[]
}

export interface Testimonial {
  name: string
  role: string
  company: string
  quote: string
  avatar?: string
}

export interface OpenSourceData {
  contributions: string
  roles: string[]
  tools: { name: string; description: string; link?: string }[]
}

export interface ProfileData {
  personal: {
    name: string
    title: string
    email: string
    phone: string
    location: string
    headline: string
    subheadline: string
    socials: Social[]
  }
  seo: {
    title: string
    description: string
    keywords: string[]
    ogImage: string
  }
  stats: Stat[]
  achievements: { label: string; value: string; description?: string }[]
  featuredProjects: Project[]
  projects: Project[]
  services: Service[]
  experience: Experience[]
  skills: SkillGroup[]
  testimonials: Testimonial[]
  openSource: OpenSourceData
}

// Actual profile data for Sumit Kumar Das
export const profileData: ProfileData = {
  personal: {
    name: 'Sumit Kumar Das',
    title: 'Full Stack Developer | Software Engineer',
    email: 'skdas5405@gmail.com',
    phone: '+91 8017081246',
    location: 'Kolkata, West Bengal, India',
    headline: 'I build real-world products across Web, AI, and Security.',
    subheadline:
      'Full-stack product engineer focused on scalable systems, GenAI workflows, and clean UX. Delivered solutions for 15+ brands across healthcare, fintech, retail, and SaaS.',
    socials: [
      {
        platform: 'GitHub',
        url: 'https://github.com/skdas20',
        icon: 'github',
      },
      {
        platform: 'LinkedIn',
        url: 'https://linkedin.com/in/sumitkumardas-ai',
        icon: 'linkedin',
      },
    ],
  },
  seo: {
    title: 'Sumit Kumar Das | Full Stack & AI Engineer',
    description: 'Portfolio of Sumit Kumar Das, a Full Stack Developer and AI Engineer specializing in scalable web systems, GenAI, and security.',
    keywords: ['Full Stack Developer', 'AI Engineer', 'React', 'Next.js', 'Cybersecurity', 'Sumit Kumar Das'],
    ogImage: '/og.svg',
  },
  stats: [
    { label: 'Brands Delivered', value: '15+' },
  ],
  achievements: [
    { label: 'GitHub Contributions', value: '900+' },
    { label: 'LeetCode Top', value: '5%' },
    { label: 'TryHackMe Top', value: '2%' },
    { label: 'Daily Streak', value: '110+ Days' },
    { label: 'VaultX Downloads', value: '1000+ in 1 Week', description: 'npm package' },
  ],
  featuredProjects: [],
  projects: [],
  services: [
    {
      title: 'MVPs & Startups',
      description:
        'Transform your idea into a working product. From design to deployment, I help startups launch fast with clean, scalable code.',
      deliverables: [
        'Full-stack web application',
        'Responsive UI/UX design',
        'Database architecture',
        'Cloud deployment',
        'Documentation',
      ],
      icon: 'rocket',
    },
    {
      title: 'Full-Stack Apps',
      description:
        'Build robust dashboards, portals, and e-commerce platforms. Modern tech stack with focus on performance and user experience.',
      deliverables: [
        'Admin dashboards',
        'Customer portals',
        'E-commerce platforms',
        'API development',
        'Third-party integrations',
      ],
      icon: 'layers',
    },
    {
      title: 'AI Features',
      description:
        'Integrate intelligent features into your product. From RAG systems to predictive models and GenAI workflows.',
      deliverables: [
        'RAG implementations',
        'ML model integration',
        'GenAI document generation',
        'Chatbot development',
        'Data pipelines',
      ],
      icon: 'brain',
    },
    {
      title: 'Security & Reliability',
      description:
        'Ensure your application is secure and reliable. Best practices, audits, and hardening for production systems.',
      deliverables: [
        'Security audits',
        'Vulnerability assessments',
        'OWASP compliance',
        'Performance optimization',
        'Monitoring setup',
      ],
      icon: 'shield',
    },
  ],
  experience: [
    {
      company: 'UrsDigitally',
      role: 'Product Engineering Intern',
      dates: 'Nov 2025 – Present',
      location: 'Kolkata, India',
      bullets: [
        'Working on AMS systems with advanced data analytics integrations',
        'End-to-end design and deployment of customized WordPress and Joomla theme sites',
      ],
      results: ['Delivered 5+ client projects'],
    },
    {
      company: 'Catchaxe.com',
      role: 'SDE Intern',
      dates: 'Sep 2025 – Present',
      bullets: [
        'Cloud scaling and AI-oriented full-stack projects with backend optimization',
        'Contributed to end-to-end system enhancements for better scalability',
      ],
      results: ['Improved deployment automation'],
    },
    {
      company: 'Agadhanimus Technologies',
      role: 'SDE Intern',
      dates: 'Jun 2025 – Present',
      bullets: [
        'Built multi-vendor e-commerce backends and responsive UIs',
        'Implemented Google-Meet-style WebRTC app with classroom tools and role controls',
      ],
      results: ['Improved page TTI by ~25%'],
    },
    {
      company: 'Health Seva',
      role: 'Tech Development Intern',
      dates: 'Jun 2025 – Aug 2025',
      bullets: [
        'Delivered React frontend + ASP.NET backend modules',
        'Converted stakeholder requirements into fast, secure releases',
      ],
      results: ['Strengthened deployment and logging'],
    },
    {
      company: 'Wipro DICE',
      role: 'AI Intern',
      dates: 'Sep 2024 – Nov 2024',
      bullets: [
        'Designed ML pipelines with TensorFlow and scikit-learn',
        'Integrated predictive models into internal dashboards with monitoring hooks',
      ],
      results: ['Cut experiment time by ~30%'],
    },
    {
      company: 'IIIT Delhi',
      role: 'Cybersecurity Intern',
      dates: 'May 2024 – Aug 2024',
      bullets: [
        'Performed vulnerability assessments on 10+ systems',
        'Built SIEM scripts for near-real-time detection',
        'Led OWASP sessions for 15 peers',
      ],
      results: ['Reduced MTTR by ~20%'],
    },
  ],
  skills: [
    {
      category: 'Languages',
      skills: ['Java', 'Python', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'Rust'],
    },
    {
      category: 'Frontend & Backend',
      skills: [
        'React.js',
        'Next.js',
        'Spring Boot',
        'ASP.NET',
        'Express.js',
        'REST APIs',
        'Microservices',
        'WebRTC',
      ],
    },
    {
      category: 'Databases & DevOps',
      skills: [
        'PostgreSQL',
        'MySQL',
        'MongoDB',
        'Docker',
        'Git/GitHub',
        'CI/CD',
        'AWS',
        'Cloudflare',
      ],
    },
    {
      category: 'AI/ML & Security',
      skills: [
        'TensorFlow',
        'PyTorch',
        'scikit-learn',
        'NLP',
        'Computer Vision',
        'Burp Suite',
        'Metasploit',
        'OWASP',
      ],
    },
  ],
  testimonials: [
    {
      name: 'Placeholder Client',
      role: 'CTO',
      company: 'Tech Startup',
      quote:
        'Sumit delivered exceptional work on our MVP. His attention to detail and technical expertise helped us launch on time.',
      avatar: undefined,
    },
    {
      name: 'Placeholder Manager',
      role: 'Engineering Manager',
      company: 'Enterprise Company',
      quote:
        'A talented developer who brings both technical skills and product thinking to every project.',
      avatar: undefined,
    },
  ],
  openSource: {
    contributions: '800+ contributions in the past year',
    roles: [
      'Project Administrator - GirlScript Summer of Code',
      'Recognized Contributor - Hacktoberfest 2024',
      'Contributor - SWOC, DevFest',
    ],
    tools: [
      {
        name: 'VaultX',
        description:
          'Ultra-lightweight, zero-trust CLI secrets management tool for developers. 1000+ npm downloads in first week.',
        link: 'https://npmjs.com/package/vaultx',
      },
    ],
  },
}

// Projects data
const projectsData: Project[] = [
  {
    slug: 'edumeet',
    title: 'EduMeet',
    oneLiner: 'Google Meet-style virtual classroom platform with WebRTC',
    description:
      'A comprehensive virtual classroom solution featuring real-time video conferencing, collaborative tools, and role-based access control for educational institutions.',
    category: 'full-stack',
    tags: ['WebRTC', 'React', 'Node.js', 'JWT', 'Real-time'],
    image: '/projects/edumeet.png',
    outcomes: [
      'Pre-tuned bitrates for superior A/V quality',
      'Low-latency SFU routing for 50+ participants',
      'JWT-gated rooms with granular role permissions',
    ],
    role: 'Full Stack Developer',
    timeline: '3 months',
    techStack: ['React', 'Node.js', 'WebRTC', 'Socket.io', 'PostgreSQL', 'JWT'],
    problem:
      'Educational institutions needed a reliable, feature-rich virtual classroom solution that could handle multiple participants with low latency while providing teachers with proper moderation tools.',
    solution:
      'Built a WebRTC-based platform with SFU architecture for efficient media routing, implementing role-based controls for hosts, co-hosts, and participants with features like screen sharing, collaborative whiteboard, and session recording.',
    architecture: `
      ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
      │   Client    │────▶│  Signaling  │────▶│  SFU Media  │
      │  (React)    │◀────│   Server    │◀────│   Server    │
      └─────────────┘     └─────────────┘     └─────────────┘
            │                    │                    │
            └────────────────────┼────────────────────┘
                                 ▼
                        ┌─────────────┐
                        │  PostgreSQL │
                        │  (Sessions) │
                        └─────────────┘
    `,
    features: [
      'Real-time video/audio with adaptive bitrate',
      'Screen sharing and collaborative whiteboard',
      'Session recording and playback',
      'Role-based permissions (host, co-host, participant)',
      'Real-time chat and Q&A',
      'Breakout rooms for group discussions',
    ],
    results: [
      'Supported 50+ concurrent participants per room',
      'Achieved <100ms latency for media streams',
      'Reduced bandwidth usage by 40% with SFU routing',
    ],
    gallery: ['/projects/edumeet-1.png', '/projects/edumeet-2.png'],
    links: {
      github: 'https://github.com/skdas20/edumeet',
    },
  },
  {
    slug: 'digilex-ai',
    title: 'DiGilex AI',
    oneLiner: 'GenAI document generator for legal and enterprise templates',
    description:
      'An AI-powered document generation platform that creates professional legal and enterprise documents using template-conditioned prompts with content guardrails.',
    category: 'ai-ml',
    tags: ['GenAI', 'LLM', 'React', 'Python', 'NLP'],
    image: '/projects/digilex.png',
    outcomes: [
      'Template-conditioned prompts with content blocks',
      'Version history and document tracking',
      'Guardrails for sensitive legal terms',
    ],
    role: 'AI/ML Developer',
    timeline: '2 months',
    techStack: ['Python', 'FastAPI', 'React', 'OpenAI API', 'PostgreSQL', 'Redis'],
    problem:
      'Legal and enterprise teams spend hours creating repetitive documents. They needed an AI solution that could generate accurate, compliant documents while maintaining version control.',
    solution:
      'Developed a GenAI platform with template-based document generation, implementing content guardrails to ensure legal compliance and version tracking for audit trails.',
    architecture: `
      ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
      │   React     │────▶│   FastAPI   │────▶│   OpenAI    │
      │   Client    │◀────│   Backend   │◀────│    API      │
      └─────────────┘     └─────────────┘     └─────────────┘
                                │
                    ┌───────────┼───────────┐
                    ▼           ▼           ▼
              ┌─────────┐ ┌─────────┐ ┌─────────┐
              │PostgreSQL│ │  Redis  │ │Templates│
              └─────────┘ └─────────┘ └─────────┘
    `,
    features: [
      'AI-powered document generation',
      'Template library with customization',
      'Content guardrails for compliance',
      'Version history and diff tracking',
      'Export to PDF, DOCX formats',
      'Collaborative editing',
    ],
    results: [
      'Reduced document creation time by 70%',
      'Generated 1000+ documents in beta',
      '99.5% compliance rate with guardrails',
    ],
    gallery: ['/projects/digilex-1.png', '/projects/digilex-2.png'],
    links: {
      github: 'https://github.com/skdas20/digilex-ai',
    },
  },
  {
    slug: 'skeo-trace',
    title: 'Skeo-Trace',
    oneLiner: 'Blockchain traceability for organic products with RBAC',
    description:
      'A Web3-based supply chain traceability platform for organic products, featuring role-based smart contracts for producers, certifiers, and retailers.',
    category: 'blockchain',
    tags: ['Blockchain', 'Web3', 'Solidity', 'React', 'RBAC'],
    image: '/projects/skeo-trace.png',
    outcomes: [
      'Immutable audit trails on blockchain',
      'Role-scoped smart contract functions',
      'QR-based product verification',
    ],
    role: 'Blockchain Developer',
    timeline: '4 months',
    techStack: ['Solidity', 'Hardhat', 'React', 'ethers.js', 'IPFS', 'Node.js'],
    problem:
      'Organic product supply chains lack transparency. Consumers cannot verify product authenticity, and stakeholders need role-based access to update product journey data.',
    solution:
      'Built a blockchain-based traceability system with RBAC smart contracts, allowing producers, certifiers, and retailers to update product data with immutable audit trails.',
    architecture: `
      ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
      │   React     │────▶│   Node.js   │────▶│  Ethereum   │
      │   DApp      │◀────│   Backend   │◀────│  Blockchain │
      └─────────────┘     └─────────────┘     └─────────────┘
                                │                    │
                                ▼                    ▼
                          ┌─────────┐         ┌─────────┐
                          │  IPFS   │         │  Smart  │
                          │ Storage │         │Contracts│
                          └─────────┘         └─────────┘
    `,
    features: [
      'Immutable product journey tracking',
      'Role-based access control (RBAC)',
      'QR code generation for verification',
      'Certificate management for certifiers',
      'Consumer-facing verification portal',
      'Analytics dashboard for stakeholders',
    ],
    results: [
      'Tracked 500+ products in pilot',
      'Reduced verification time by 80%',
      'Zero tampering incidents',
    ],
    gallery: ['/projects/skeo-trace-1.png', '/projects/skeo-trace-2.png'],
    links: {
      github: 'https://github.com/skdas20/skeo-trace',
    },
  },
  {
    slug: 'health-tracking',
    title: 'AI Health Tracking',
    oneLiner: 'Interpretable ML for maternal and mental health monitoring',
    description:
      'An AI-driven health tracking system for maternal and mental health, featuring interpretable ML models, privacy-aware data handling, and clinician dashboards.',
    category: 'ai-ml',
    tags: ['AI/ML', 'Healthcare', 'Python', 'React', 'Privacy'],
    image: '/projects/health-tracking.png',
    outcomes: [
      'Interpretable ML for multimodal health signals',
      'Privacy-aware data handling with consent flows',
      'Early-risk surfacing for clinicians',
    ],
    role: 'ML Engineer',
    timeline: '5 months',
    techStack: ['Python', 'TensorFlow', 'React', 'FastAPI', 'PostgreSQL', 'HIPAA'],
    problem:
      'Healthcare providers need tools to monitor maternal and mental health with early risk detection, while ensuring patient privacy and providing explainable predictions.',
    solution:
      'Developed an interpretable ML system that processes multimodal health data, surfaces early risks with explanations, and maintains strict privacy compliance with consent management.',
    architecture: `
      ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
      │  Patient    │────▶│   FastAPI   │────▶│  ML Models  │
      │   App       │◀────│   Backend   │◀────│ (TensorFlow)│
      └─────────────┘     └─────────────┘     └─────────────┘
                                │
                    ┌───────────┼───────────┐
                    ▼           ▼           ▼
              ┌─────────┐ ┌─────────┐ ┌─────────┐
              │PostgreSQL│ │ Consent │ │Clinician│
              │(Encrypted)│ │ Manager │ │Dashboard│
              └─────────┘ └─────────┘ └─────────┘
    `,
    features: [
      'Multimodal health signal processing',
      'Interpretable risk predictions with SHAP',
      'Privacy-first data architecture',
      'Consent management system',
      'Clinician dashboard with alerts',
      'Patient mobile app',
    ],
    results: [
      '85% accuracy in early risk detection',
      'HIPAA-compliant data handling',
      'Reduced false positives by 40%',
    ],
    gallery: ['/projects/health-1.png', '/projects/health-2.png'],
    links: {
      github: 'https://github.com/skdas20/health-tracking',
    },
  },
  {
    slug: 'melomv',
    title: 'MelomV',
    oneLiner: 'Emotion-driven music player with face and gesture recognition',
    description:
      'An intelligent music player that detects user emotions through facial expressions and gestures, automatically curating playlists to match or improve mood.',
    category: 'ai-ml',
    tags: ['Computer Vision', 'CNN', 'Python', 'React', 'Emotion AI'],
    image: '/projects/melomv.png',
    outcomes: [
      'Real-time emotion detection via CNN',
      'Gesture-based playback controls',
      'Mood-adaptive playlist curation',
    ],
    role: 'ML Developer',
    timeline: '2 months',
    techStack: ['Python', 'TensorFlow', 'OpenCV', 'React', 'Spotify API'],
    problem:
      'Traditional music players require manual interaction. Users wanted a hands-free, emotion-aware music experience that adapts to their current mood.',
    solution:
      'Built a CNN-based emotion recognition system with gesture controls, integrating with Spotify to automatically curate playlists based on detected emotions.',
    architecture: `
      ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
      │   Webcam    │────▶│  Emotion    │────▶│  Playlist   │
      │   Feed      │     │  Detection  │     │  Generator  │
      └─────────────┘     └─────────────┘     └─────────────┘
            │                    │                    │
            ▼                    ▼                    ▼
      ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
      │   Gesture   │     │    CNN      │     │  Spotify    │
      │  Detection  │     │   Model     │     │    API      │
      └─────────────┘     └─────────────┘     └─────────────┘
    `,
    features: [
      'Real-time facial emotion detection',
      'Gesture-based playback controls',
      'Mood-based playlist generation',
      'Spotify integration',
      'Emotion history tracking',
      'Custom mood-music mappings',
    ],
    results: [
      '92% emotion detection accuracy',
      '<50ms inference latency',
      'Smooth gesture recognition',
    ],
    gallery: ['/projects/melomv-1.png', '/projects/melomv-2.png'],
    links: {
      github: 'https://github.com/skdas20/melomv',
    },
  },
  {
    slug: 'vaultx',
    title: 'VaultX',
    oneLiner: 'Zero-trust CLI secrets management tool for developers',
    description:
      'An ultra-lightweight, cryptographically secure CLI tool for managing development secrets with zero-trust architecture and WebAssembly integration.',
    category: 'security',
    tags: ['Rust', 'Security', 'CLI', 'WebAssembly', 'Cryptography'],
    image: '/projects/vaultx.png',
    outcomes: [
      '1000+ npm downloads in first week',
      'Optimized Rust binary to 2MB',
      'Zero-trust security architecture',
    ],
    role: 'Founder & Developer',
    timeline: '1 month',
    techStack: ['Rust', 'WebAssembly', 'Node.js', 'AES-256', 'Argon2'],
    problem:
      'Developers often store secrets in plain text or use heavy enterprise solutions. They needed a lightweight, secure, and developer-friendly secrets management tool.',
    solution:
      'Built VaultX with Rust for performance and security, implementing AES-256 encryption with Argon2 key derivation, packaged as a tiny CLI with WebAssembly support.',
    architecture: `
      ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
      │    CLI      │────▶│   Rust      │────▶│  Encrypted  │
      │  Interface  │◀────│   Core      │◀────│   Storage   │
      └─────────────┘     └─────────────┘     └─────────────┘
                                │
                    ┌───────────┼───────────┐
                    ▼           ▼           ▼
              ┌─────────┐ ┌─────────┐ ┌─────────┐
              │ AES-256 │ │ Argon2  │ │  WASM   │
              │Encryption│ │   KDF   │ │ Binding │
              └─────────┘ └─────────┘ └─────────┘
    `,
    features: [
      'AES-256-GCM encryption',
      'Argon2id key derivation',
      'Environment variable injection',
      'Project-scoped secrets',
      'Git-friendly encrypted storage',
      'Cross-platform support',
    ],
    results: [
      '1000+ downloads in first week',
      '2MB binary size',
      'Zero security vulnerabilities',
    ],
    gallery: ['/projects/vaultx-1.png', '/projects/vaultx-2.png'],
    links: {
      github: 'https://github.com/skdas20/vaultx',
      live: 'https://npmjs.com/package/vaultx',
    },
  },
  {
    slug: 'churn-predictor',
    title: 'RL Churn Predictor',
    oneLiner: 'Reinforcement learning-based customer churn prediction',
    description:
      'A churn prediction system using reinforcement learning with policy-aware signals, feature drift detection, and business-aligned threshold calibration.',
    category: 'ai-ml',
    tags: ['Reinforcement Learning', 'Python', 'ML', 'Analytics'],
    image: '/projects/churn.png',
    outcomes: [
      'Policy-aware reinforcement signals',
      'Feature drift detection',
      'Business-aligned alert thresholds',
    ],
    role: 'ML Intern',
    timeline: '2 months',
    techStack: ['Python', 'TensorFlow', 'scikit-learn', 'Pandas', 'Streamlit'],
    problem:
      'Traditional churn models lack adaptability to changing customer behavior and business priorities. Companies needed a system that could learn and adjust predictions dynamically.',
    solution:
      'Implemented an RL-based churn predictor that incorporates business feedback as reward signals, with drift detection to maintain model accuracy over time.',
    architecture: `
      ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
      │  Customer   │────▶│   Feature   │────▶│  RL Agent   │
      │   Data      │     │  Pipeline   │     │  (Policy)   │
      └─────────────┘     └─────────────┘     └─────────────┘
                                │                    │
                                ▼                    ▼
                          ┌─────────────┐     ┌─────────────┐
                          │   Drift     │     │  Business   │
                          │  Detection  │     │  Feedback   │
                          └─────────────┘     └─────────────┘
    `,
    features: [
      'RL-based prediction model',
      'Feature drift monitoring',
      'Threshold calibration UI',
      'Explainability hooks',
      'Real-time scoring API',
      'Business feedback integration',
    ],
    results: [
      '15% improvement over baseline',
      'Reduced false positives by 25%',
      'Automated drift alerts',
    ],
    gallery: ['/projects/churn-1.png', '/projects/churn-2.png'],
    links: {
      github: 'https://github.com/skdas20/churn-predictor',
    },
  },
]

// Set featured projects (first 4)
profileData.featuredProjects = projectsData.slice(0, 4)
profileData.projects = projectsData

export default profileData
