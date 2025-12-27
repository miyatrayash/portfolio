import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, User, ExternalLink, Github } from 'lucide-react'
import { getProjectBySlug, getAllProjectSlugs, siteConfig } from '@/lib/data'
import type { ProjectCategory } from '@/types'

const categoryColors: Record<ProjectCategory, string> = {
  backend: 'bg-accent-cyan/15 text-accent-cyan border-accent-cyan/30',
  frontend: 'bg-accent-amber/15 text-accent-amber border-accent-amber/30',
  'ai-ml': 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  devops: 'bg-green-500/15 text-green-400 border-green-500/30',
  fullstack: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
}

const categoryLabels: Record<ProjectCategory, string> = {
  backend: 'Backend',
  frontend: 'Frontend',
  'ai-ml': 'AI/ML',
  devops: 'DevOps',
  fullstack: 'Full Stack',
}

// Generate static params for all projects
export function generateStaticParams() {
  const slugs = getAllProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

// Generate metadata for each project page
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  return {
    title: `${project.title} | ${siteConfig.name}`,
    description: project.description,
    openGraph: {
      title: `${project.title} | ${siteConfig.name}`,
      description: project.description,
      type: 'article',
    },
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  return (
    <article className="min-h-screen pt-24 pb-20">
      <div className="section-container max-w-4xl">
        {/* Back Link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-foreground-muted hover:text-accent-cyan transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>

        {/* Header */}
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span
              className={`px-3 py-1 text-sm font-medium rounded-full border ${categoryColors[project.category]}`}
            >
              {categoryLabels[project.category]}
            </span>
            {project.featured && (
              <span className="px-3 py-1 text-sm font-medium bg-accent-amber/15 text-accent-amber border border-accent-amber/30 rounded-full">
                Featured
              </span>
            )}
          </div>

          <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            {project.title}
          </h1>

          <p className="text-xl text-foreground-muted mb-6">
            {project.tagline}
          </p>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-foreground-muted">
            {project.role && (
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-accent-cyan" />
                <span>{project.role}</span>
              </div>
            )}
            {project.startDate && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent-amber" />
                <span>
                  {project.startDate} — {project.endDate || 'Present'}
                </span>
              </div>
            )}
          </div>

          {/* Links */}
          {(project.links?.github || project.links?.live) && (
            <div className="flex items-center gap-4 mt-6">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-glass-border rounded-lg text-foreground hover:border-accent-cyan/50 hover:bg-accent-cyan/5 transition-all"
                >
                  <Github className="w-4 h-4" />
                  View Code
                </a>
              )}
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-accent-cyan text-background rounded-lg hover:bg-accent-cyan/90 transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  View Live
                </a>
              )}
            </div>
          )}
        </header>

        {/* Content */}
        <div className="space-y-12">
          {/* Overview */}
          <section className="glass-card">
            <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="text-accent-cyan font-mono">01.</span> Overview
            </h2>
            <p className="text-foreground-muted leading-relaxed">
              {project.description}
            </p>
            <div className="mt-4 p-4 bg-background-tertiary/50 rounded-lg border border-glass-border">
              <p className="text-accent-amber font-medium">
                💡 Impact: {project.impact}
              </p>
            </div>
          </section>

          {/* Problem */}
          {project.problem && (
            <section className="glass-card">
              <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="text-accent-cyan font-mono">02.</span> The Problem
              </h2>
              <p className="text-foreground-muted leading-relaxed">
                {project.problem}
              </p>
            </section>
          )}

          {/* Approach */}
          {project.approach && (
            <section className="glass-card">
              <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="text-accent-cyan font-mono">03.</span> Approach
              </h2>
              <p className="text-foreground-muted leading-relaxed">
                {project.approach}
              </p>
            </section>
          )}

          {/* Tech Stack */}
          <section className="glass-card">
            <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
              <span className="text-accent-cyan font-mono">04.</span> Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-sm font-mono bg-background-tertiary rounded-lg text-foreground-muted border border-glass-border"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Results */}
          {project.results && project.results.length > 0 && (
            <section className="glass-card">
              <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
                <span className="text-accent-cyan font-mono">05.</span> Results & Impact
              </h2>
              <ul className="space-y-3">
                {project.results.map((result, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-foreground-muted"
                  >
                    <span className="text-accent-amber mt-1">✓</span>
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Navigation */}
        <div className="mt-16 pt-8 border-t border-glass-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/projects"
              className="text-foreground-muted hover:text-accent-cyan transition-colors"
            >
              ← All Projects
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-accent-cyan text-background rounded-lg hover:bg-accent-cyan/90 transition-all"
            >
              Let&apos;s Work Together
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}

