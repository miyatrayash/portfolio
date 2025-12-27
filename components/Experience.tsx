'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, MapPin, Calendar, Building2 } from 'lucide-react'
import { resumeData } from '@/lib/data'
import type { Experience as ExperienceType } from '@/types'
import SectionHeading from './ui/SectionHeading'
import { cn } from '@/lib/utils'

// Group experiences by company
interface CompanyGroup {
  company: string
  location?: string
  positions: ExperienceType[]
  totalDuration: string
}

function groupByCompany(experiences: ExperienceType[]): CompanyGroup[] {
  const groups: Record<string, CompanyGroup> = {}

  experiences.forEach((exp) => {
    if (!groups[exp.company]) {
      groups[exp.company] = {
        company: exp.company,
        location: exp.location,
        positions: [],
        totalDuration: '',
      }
    }
    groups[exp.company].positions.push(exp)
  })

  // Calculate total duration and sort positions within each company
  Object.values(groups).forEach((group) => {
    group.positions.sort((a, b) => {
      // Sort by start date descending (most recent first)
      return new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
    })

    // Get earliest start and latest end
    const earliestStart = group.positions[group.positions.length - 1].startDate
    const latestEnd = group.positions[0].endDate
    group.totalDuration = `${earliestStart} — ${latestEnd}`
  })

  return Object.values(groups)
}

export default function Experience() {
  const { experiences } = resumeData
  const companyGroups = useMemo(() => groupByCompany(experiences), [experiences])
  const [expandedPositions, setExpandedPositions] = useState<Set<string>>(
    new Set([experiences[0]?.id])
  )

  const togglePosition = (id: string) => {
    setExpandedPositions((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="section-container">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey and career progression"
        />

        <div className="max-w-4xl mx-auto space-y-8">
          {companyGroups.map((group, groupIndex) => {
            const isCurrentCompany = group.positions[0].endDate === 'Present'

            return (
              <motion.div
                key={group.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
                className="glass-card !p-0 overflow-hidden"
              >
                {/* Company Header */}
                <div className="px-6 py-5 bg-background-tertiary/50 border-b border-glass-border">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-accent-cyan/10 rounded-lg">
                        <Building2 className="w-5 h-5 text-accent-cyan" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-heading font-bold text-foreground">
                            {group.company}
                          </h3>
                          {isCurrentCompany && (
                            <span className="px-2 py-0.5 text-xs font-medium bg-accent-cyan/15 text-accent-cyan rounded-full">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-foreground-muted mt-1">
                          {group.location && (
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" />
                              {group.location}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {group.totalDuration}
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="text-sm text-foreground-subtle font-mono">
                      {group.positions.length} position{group.positions.length > 1 ? 's' : ''}
                    </span>
                  </div>
                </div>

                {/* Positions */}
                <div className="divide-y divide-glass-border">
                  {group.positions.map((position, posIndex) => {
                    const isExpanded = expandedPositions.has(position.id)
                    const isCurrent = position.endDate === 'Present'

                    return (
                      <div key={position.id} className="relative">
                        {/* Position Timeline Indicator */}
                        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan/50 to-accent-amber/30 hidden md:block" />

                        <div
                          className={cn(
                            'px-6 py-5 md:pl-12 cursor-pointer transition-colors hover:bg-background-secondary/30',
                            isExpanded && 'bg-background-secondary/20'
                          )}
                          onClick={() => togglePosition(position.id)}
                        >
                          {/* Position Dot */}
                          <div
                            className={cn(
                              'absolute left-6 top-7 -translate-x-1/2 w-3 h-3 rounded-full border-2 hidden md:block',
                              isCurrent
                                ? 'bg-accent-cyan border-accent-cyan'
                                : 'bg-background border-accent-amber'
                            )}
                          />

                          {/* Position Header */}
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-2 mb-1">
                                <h4 className="text-lg font-heading font-semibold text-foreground">
                                  {position.role}
                                </h4>
                              </div>
                              <p className="text-sm text-foreground-muted flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" />
                                {position.startDate} — {position.endDate}
                              </p>
                            </div>
                            <motion.div
                              animate={{ rotate: isExpanded ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                              className="mt-1"
                            >
                              <ChevronDown className="w-5 h-5 text-foreground-muted" />
                            </motion.div>
                          </div>

                          {/* Description */}
                          <p className="mt-3 text-foreground-muted text-sm leading-relaxed">
                            {position.description}
                          </p>

                          {/* Expanded Content */}
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="overflow-hidden"
                              >
                                {/* Key Achievements */}
                                <div className="mt-5 pt-5 border-t border-glass-border/50">
                                  <h5 className="text-sm font-heading font-semibold text-foreground mb-3">
                                    Key Achievements
                                  </h5>
                                  <ul className="space-y-2.5">
                                    {position.highlights.map((highlight, i) => (
                                      <li
                                        key={i}
                                        className="flex items-start gap-3 text-sm text-foreground-muted"
                                      >
                                        <span className="text-accent-cyan mt-0.5 shrink-0">▸</span>
                                        <span className="leading-relaxed">{highlight}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* Projects */}
                                {position.projects && position.projects.length > 0 && (
                                  <div className="mt-5 pt-5 border-t border-glass-border/50">
                                    <h5 className="text-sm font-heading font-semibold text-foreground mb-4">
                                      Key Projects
                                    </h5>
                                    <div className="space-y-4">
                                      {position.projects.map((project, i) => (
                                        <div
                                          key={i}
                                          className="p-4 bg-background-tertiary/30 rounded-lg border border-glass-border/50"
                                        >
                                          <h6 className="font-medium text-foreground mb-1.5">
                                            {project.name}
                                          </h6>
                                          <p className="text-sm text-foreground-muted mb-3 leading-relaxed">
                                            {project.description}
                                          </p>
                                          <div className="flex flex-wrap gap-1.5 mb-3">
                                            {project.technologies.map((tech) => (
                                              <span
                                                key={tech}
                                                className="px-2 py-1 text-xs font-mono bg-background-secondary/80 rounded text-foreground-muted"
                                              >
                                                {tech}
                                              </span>
                                            ))}
                                          </div>
                                          <ul className="space-y-1.5">
                                            {project.highlights.slice(0, 3).map((h, hi) => (
                                              <li
                                                key={hi}
                                                className="flex items-start gap-2 text-xs text-foreground-muted"
                                              >
                                                <span className="text-accent-amber mt-0.5 shrink-0">•</span>
                                                <span className="leading-relaxed">{h}</span>
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
