'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Github, Linkedin, Mail, FileText } from 'lucide-react'
import { resumeData, getSocialUrl, siteConfig } from '@/lib/data'
import ParticleBackground from './ui/ParticleBackground'

export default function Hero() {
  const { personal } = resumeData

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <ParticleBackground particleCount={40} connectionDistance={120} />

      <div className="section-container relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Terminal-style greeting */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-background-secondary/50 border border-glass-border rounded-full"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-mono text-foreground-muted">
              Available for opportunities
            </span>
          </motion.div>

          {/* Name and Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold mb-6"
          >
            <span className="text-foreground">Hi, I&apos;m </span>
            <span className="gradient-text">{personal.name}</span>
          </motion.h1>

          {/* Tagline with terminal prompt */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <p className="text-xl md:text-2xl lg:text-3xl font-heading text-foreground-muted mb-4">
              {personal.title}
            </p>
            <p className="text-lg md:text-xl text-foreground-muted max-w-2xl mx-auto font-mono">
              <span className="text-accent-cyan">{'>'}</span>{' '}
              {personal.tagline}
              <span className="cursor-blink" />
            </p>
          </motion.div>

          {/* Tech stack preview */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-3 mb-10"
          >
            {['Java', 'Spring Boot', 'Python', 'TypeScript', 'AWS'].map((tech, index) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-sm font-mono bg-background-secondary border border-glass-border rounded-md text-foreground-muted"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-4 text-base font-medium bg-accent-cyan text-background rounded-lg hover:bg-accent-cyan/90 transition-all hover:shadow-[0_0_30px_rgba(0,217,255,0.3)]"
            >
              View My Work
            </a>
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 text-base font-medium border border-glass-border rounded-lg text-foreground hover:border-accent-cyan/50 hover:bg-accent-cyan/5 transition-all"
            >
              <FileText className="w-5 h-5" />
              Download Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center justify-center gap-6"
          >
            <a
              href={getSocialUrl('github')}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-foreground-muted hover:text-accent-cyan transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href={getSocialUrl('linkedin')}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-foreground-muted hover:text-accent-cyan transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="p-3 text-foreground-muted hover:text-accent-cyan transition-colors"
              aria-label="Email"
            >
              <Mail className="w-6 h-6" />
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2 text-foreground-muted hover:text-accent-cyan transition-colors"
          >
            <span className="text-xs font-mono">scroll</span>
            <ArrowDown className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
