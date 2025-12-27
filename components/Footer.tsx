import Link from 'next/link'
import { Github, Linkedin, Mail, Heart, Bot, Zap } from 'lucide-react'
import { resumeData, navItems, getSocialUrl, siteConfig } from '@/lib/data'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { personal } = resumeData

  return (
    <footer className="border-t border-glass-border bg-background-secondary/50">
      <div className="section-container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link
              href="/"
              className="text-xl font-heading font-bold text-foreground inline-block"
            >
              <span className="text-accent-cyan">{'<'}</span>
              YM
              <span className="text-accent-cyan">{'/>'}</span>
            </Link>
            <p className="text-foreground-muted text-sm max-w-xs">
              {personal.tagline}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4 pt-2">
              <a
                href={getSocialUrl('github')}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-foreground-muted hover:text-accent-cyan transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={getSocialUrl('linkedin')}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-foreground-muted hover:text-accent-cyan transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="p-2 text-foreground-muted hover:text-accent-cyan transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-heading font-semibold text-foreground uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-foreground-muted hover:text-accent-cyan transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/projects"
                  className="text-sm text-foreground-muted hover:text-accent-cyan transition-colors"
                >
                  All Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-heading font-semibold text-foreground uppercase tracking-wider">
              Get In Touch
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href={`mailto:${personal.email}`}
                  className="text-sm text-foreground-muted hover:text-accent-cyan transition-colors"
                >
                  {personal.email}
                </a>
              </li>
              <li>
                <span className="text-sm text-foreground-muted">
                  {personal.location}
                </span>
              </li>
            </ul>
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-accent-cyan hover:text-accent-amber transition-colors"
            >
              View Resume →
            </a>
          </div>
        </div>

        {/* AI Disclaimer - Humorous */}
        <div className="mt-12 pt-6 border-t border-glass-border">
          <div className="flex items-center justify-center gap-2 mb-6 px-4 py-3 bg-background-tertiary/50 rounded-lg border border-glass-border max-w-2xl mx-auto">
            <Bot className="w-4 h-4 text-accent-cyan shrink-0" />
            <p className="text-xs text-foreground-subtle font-mono text-center">
              <span className="text-accent-amber">// DISCLAIMER:</span>{' '}
              This portfolio was pair-programmed with AI because deadlines don&apos;t believe in sleep.{' '}
              <span className="text-foreground-muted">The skills & experience are 100% human-earned though!</span>{' '}
              <Zap className="w-3 h-3 text-accent-amber inline" />
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-glass-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-foreground-subtle flex items-center gap-1">
            © {currentYear} {personal.name}. Built with{' '}
            <Heart className="w-4 h-4 text-accent-amber inline" /> using Next.js
          </p>
          <p className="text-xs text-foreground-subtle font-mono">
            <span className="text-accent-cyan">const</span> status ={' '}
            <span className="text-accent-amber">&quot;open_to_opportunities&quot;</span>;
          </p>
        </div>
      </div>
    </footer>
  )
}
