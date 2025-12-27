'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowUpRight, Github, FileText, ExternalLink } from 'lucide-react'
import { getFeaturedProjects } from '@/lib/data'
import type { Project, ProjectCategory } from '@/types'
import SectionHeading from './ui/SectionHeading'
import { cn } from '@/lib/utils'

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

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group glass-card h-full flex flex-col"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <span
          className={cn(
            'px-2.5 py-1 text-xs font-medium rounded-full border',
            categoryColors[project.category]
          )}
        >
          {categoryLabels[project.category]}
        </span>
        <div className="flex items-center gap-2">
          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-foreground-muted hover:text-accent-cyan transition-colors"
              aria-label={`View ${project.title} on GitHub`}
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.links?.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-foreground-muted hover:text-accent-cyan transition-colors"
              aria-label={`View ${project.title} live`}
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="text-xl font-heading font-semibold text-foreground mb-2 group-hover:text-accent-cyan transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-foreground-muted mb-3">
          {project.tagline}
        </p>
        <p className="text-sm text-accent-amber/90 font-medium mb-4">
          💡 {project.impact}
        </p>
      </div>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.technologies.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="px-2 py-1 text-xs font-mono bg-background-tertiary rounded text-foreground-muted"
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > 5 && (
          <span className="px-2 py-1 text-xs font-mono text-foreground-subtle">
            +{project.technologies.length - 5}
          </span>
        )}
      </div>

      {/* Action */}
      {project.links?.caseStudy && (
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-accent-cyan hover:text-accent-amber transition-colors"
        >
          <FileText className="w-4 h-4" />
          View Case Study
          <ArrowUpRight className="w-3 h-3" />
        </Link>
      )}
    </motion.article>
  )
}

export default function FeaturedProjects() {
  const featuredProjects = getFeaturedProjects()

  return (
    <section id="projects" className="py-20 md:py-28 bg-background-secondary/30">
      <div className="section-container">
        <SectionHeading
          title="Featured Projects"
          subtitle="A selection of projects I've worked on that showcase my skills"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        {/* View All Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium border border-glass-border rounded-lg text-foreground hover:border-accent-cyan/50 hover:bg-accent-cyan/5 transition-all group"
          >
            View All Projects
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

