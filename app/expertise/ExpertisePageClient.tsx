'use client'

import { motion } from 'framer-motion'
import { 
  Server, 
  Database, 
  Globe, 
  Palette, 
  ShoppingCart,
  FileCode,
  Building2,
  Lightbulb,
  Layers,
  Cpu,
  Shield,
  Cloud
} from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

// Tech stack with icons represented by colored circles
const frontendStack = [
  { name: 'React.js', color: '#61DAFB', initial: 'R' },
  { name: 'Next.js', color: '#ffffff', initial: 'N' },
  { name: 'TypeScript', color: '#3178C6', initial: 'TS' },
  { name: 'Tailwind CSS', color: '#06B6D4', initial: 'TW' },
  { name: 'Framer Motion', color: '#FF0055', initial: 'FM' },
  { name: 'Redux', color: '#764ABC', initial: 'Rx' },
  { name: 'Vue.js', color: '#4FC08D', initial: 'V' },
  { name: 'HTML5/CSS3', color: '#E34F26', initial: 'H5' },
]

const backendStack = [
  { name: 'Node.js', color: '#339933', initial: 'NJ' },
  { name: 'Express.js', color: '#ffffff', initial: 'Ex' },
  { name: 'Spring Boot', color: '#6DB33F', initial: 'SB' },
  { name: 'FastAPI', color: '#009688', initial: 'FA' },
  { name: 'Django', color: '#092E20', initial: 'Dj' },
  { name: 'ASP.NET', color: '#512BD4', initial: 'AS' },
  { name: 'GraphQL', color: '#E10098', initial: 'GQ' },
  { name: 'REST APIs', color: '#00D4FF', initial: 'RS' },
]

const databaseStack = [
  { name: 'PostgreSQL', color: '#4169E1', initial: 'PG' },
  { name: 'MongoDB', color: '#47A248', initial: 'MG' },
  { name: 'MySQL', color: '#4479A1', initial: 'MY' },
  { name: 'Redis', color: '#DC382D', initial: 'RD' },
  { name: 'Prisma', color: '#2D3748', initial: 'PR' },
  { name: 'Firebase', color: '#FFCA28', initial: 'FB' },
]

const devopsStack = [
  { name: 'Docker', color: '#2496ED', initial: 'DK' },
  { name: 'AWS', color: '#FF9900', initial: 'AW' },
  { name: 'Vercel', color: '#ffffff', initial: 'VL' },
  { name: 'GitHub Actions', color: '#2088FF', initial: 'GA' },
  { name: 'Nginx', color: '#009639', initial: 'NX' },
  { name: 'Linux', color: '#FCC624', initial: 'LX' },
]

const cmsServices = [
  {
    title: 'WordPress',
    description: 'Custom themes, plugins, and full-stack solutions.',
    icon: Globe,
  },
  {
    title: 'Shopify',
    description: 'Custom themes, apps, and e-commerce integrations.',
    icon: ShoppingCart,
  },
  {
    title: 'October CMS',
    description: 'Laravel-powered custom CMS solutions.',
    icon: FileCode,
  },
  {
    title: 'Headless CMS',
    description: 'Strapi, Contentful, Sanity integrations.',
    icon: Layers,
  },
]

const consultancyServices = [
  {
    title: 'Architecture',
    description: 'System design and microservices planning.',
    icon: Building2,
  },
  {
    title: 'Digital Solutions',
    description: 'End-to-end transformation strategy.',
    icon: Lightbulb,
  },
  {
    title: 'Code Review',
    description: 'Performance audits and optimization.',
    icon: Cpu,
  },
  {
    title: 'Security',
    description: 'Vulnerability assessment and OWASP.',
    icon: Shield,
  },
]

function TechCard({ name, color, initial }: { name: string; color: string; initial: string }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.05, y: -5 }}
      className="group relative flex flex-col items-center p-4 rounded-xl bg-background-card border border-border hover:border-accent/40 transition-all duration-300 cursor-default"
    >
      {/* Glow effect */}
      <div 
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity blur-xl"
        style={{ backgroundColor: color }}
      />
      
      {/* Icon circle */}
      <div 
        className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-3 border-2 transition-all duration-300 group-hover:scale-110"
        style={{ 
          borderColor: color,
          backgroundColor: `${color}15`,
        }}
      >
        <span 
          className="text-sm font-bold"
          style={{ color: color }}
        >
          {initial}
        </span>
      </div>
      
      {/* Name */}
      <span className="text-sm font-medium text-text-primary text-center">{name}</span>
      
      {/* Bottom accent line */}
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 group-hover:w-1/2 transition-all duration-300 rounded-full"
        style={{ backgroundColor: color }}
      />
    </motion.div>
  )
}

function ServiceCard({ 
  title, 
  description, 
  icon: Icon 
}: { 
  title: string
  description: string
  icon: React.ElementType 
}) {
  return (
    <div className="group p-5 rounded-xl bg-background-card border border-border hover:border-accent/30 transition-all duration-300 h-full">
      <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
        <Icon className="w-5 h-5 text-accent" />
      </div>
      <h3 className="text-base font-heading font-bold text-text-primary mb-1">{title}</h3>
      <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
    </div>
  )
}

export function ExpertisePageClient() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 gradient-radial-top" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-text-primary">
              My Expertise
            </h1>
            <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
              Full-stack development, CMS solutions, and technical consultancy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Frontend */}
      <section className="py-12">
        <div className="container-custom">
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
              <Palette className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h2 className="text-2xl font-heading font-bold text-text-primary">Frontend</h2>
              <p className="text-text-secondary text-sm">Modern, responsive user interfaces</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {frontendStack.map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <TechCard {...tech} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Backend */}
      <section className="py-12 bg-background-secondary/30">
        <div className="container-custom">
          <motion.div
            initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
              <Server className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h2 className="text-2xl font-heading font-bold text-text-primary">Backend</h2>
              <p className="text-text-secondary text-sm">Scalable APIs and server-side apps</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {backendStack.map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <TechCard {...tech} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Database & DevOps */}
      <section className="py-12">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Databases */}
            <div>
              <motion.div
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-8"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <Database className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-heading font-bold text-text-primary">Databases</h2>
                  <p className="text-text-secondary text-sm">SQL & NoSQL solutions</p>
                </div>
              </motion.div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {databaseStack.map((tech, i) => (
                  <motion.div
                    key={tech.name}
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <TechCard {...tech} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* DevOps */}
            <div>
              <motion.div
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-8"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <Cloud className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-heading font-bold text-text-primary">DevOps & Cloud</h2>
                  <p className="text-text-secondary text-sm">Deployment & infrastructure</p>
                </div>
              </motion.div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {devopsStack.map((tech, i) => (
                  <motion.div
                    key={tech.name}
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <TechCard {...tech} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CMS & Consultancy */}
      <section className="py-12 bg-background-secondary/30">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            {/* CMS */}
            <div>
              <motion.div
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-8"
              >
                <h2 className="text-2xl font-heading font-bold text-text-primary">CMS & E-commerce</h2>
                <p className="text-text-secondary text-sm mt-1">Custom platform solutions</p>
              </motion.div>

              <div className="grid grid-cols-2 gap-4">
                {cmsServices.map((service, index) => (
                  <motion.div
                    key={service.title}
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ServiceCard {...service} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Consultancy */}
            <div>
              <motion.div
                initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-8"
              >
                <h2 className="text-2xl font-heading font-bold text-text-primary">Technical Consultancy</h2>
                <p className="text-text-secondary text-sm mt-1">Strategic guidance</p>
              </motion.div>

              <div className="grid grid-cols-2 gap-4">
                {consultancyServices.map((service, index) => (
                  <motion.div
                    key={service.title}
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ServiceCard {...service} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
