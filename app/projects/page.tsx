'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowUpRight, Github, ExternalLink, FileText, Filter } from 'lucide-react'
import { resumeData } from '@/lib/data'
import type { Project, ProjectCategory } from '@/types'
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

const allCategories: (ProjectCategory | 'all')[] = ['all', 'backend', 'frontend', 'fullstack', 'ai-ml', 'devops']

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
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
        <h2 className="text-xl font-heading font-semibold text-foreground mb-2 group-hover:text-accent-cyan transition-colors">
          {project.title}
        </h2>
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

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'all'>('all')
  const [sortBy, setSortBy] = useState<'featured' | 'recent'>('featured')

  const filteredProjects = useMemo(() => {
    let projects = [...resumeData.projects]

    // Filter by category
    if (selectedCategory !== 'all') {
      projects = projects.filter(p => p.category === selectedCategory)
    }

    // Sort
    if (sortBy === 'featured') {
      projects.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }
    // For 'recent', projects are already in chronological order in data

    return projects
  }, [selectedCategory, sortBy])

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-accent-cyan" />
            <span className="text-accent-cyan font-mono text-sm">// all_projects</span>
            <span className="h-px w-8 bg-accent-cyan" />
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
            Projects
          </h1>
          <p className="text-foreground-muted max-w-2xl mx-auto">
            A collection of projects I&apos;ve worked on, showcasing my experience in backend systems, 
            AI/ML solutions, and full-stack development.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          {/* Category Filter */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <Filter className="w-4 h-4 text-foreground-muted" />
            {allCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'px-3 py-1.5 text-sm font-medium rounded-lg border transition-all',
                  selectedCategory === category
                    ? 'bg-accent-cyan/15 text-accent-cyan border-accent-cyan/30'
                    : 'border-glass-border text-foreground-muted hover:border-foreground-subtle hover:text-foreground'
                )}
              >
                {category === 'all' ? 'All' : categoryLabels[category]}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-foreground-muted">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'recent')}
              className="px-3 py-1.5 text-sm bg-background-tertiary border border-glass-border rounded-lg text-foreground focus:border-accent-cyan outline-none"
            >
              <option value="featured">Featured</option>
              <option value="recent">Recent</option>
            </select>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </motion.div>

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-foreground-muted">
              No projects found in this category.
            </p>
            <button
              onClick={() => setSelectedCategory('all')}
              className="mt-4 text-accent-cyan hover:text-accent-amber transition-colors"
            >
              View all projects
            </button>
          </motion.div>
        )}

        {/* Back to Home */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-foreground-muted hover:text-accent-cyan transition-colors"
          >
            ← Back to Home
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

