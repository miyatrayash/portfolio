'use client'

import { motion } from 'framer-motion'
import { Server, Layout, Cloud, Brain, Database, Wrench } from 'lucide-react'
import { resumeData, getSkillsByCategory } from '@/lib/data'
import type { SkillCategory } from '@/types'
import SectionHeading from './ui/SectionHeading'
import { cn } from '@/lib/utils'

const categoryConfig: Record<
  SkillCategory,
  { label: string; icon: React.ComponentType<{ className?: string }>; color: string }
> = {
  backend: { label: 'Backend', icon: Server, color: 'text-accent-cyan' },
  frontend: { label: 'Frontend', icon: Layout, color: 'text-accent-amber' },
  cloud: { label: 'Cloud & DevOps', icon: Cloud, color: 'text-green-400' },
  'ai-ml': { label: 'AI & ML', icon: Brain, color: 'text-purple-400' },
  database: { label: 'Database', icon: Database, color: 'text-blue-400' },
  tools: { label: 'Tools & Others', icon: Wrench, color: 'text-orange-400' },
}

const categoryOrder: SkillCategory[] = ['backend', 'frontend', 'database', 'cloud', 'ai-ml', 'tools']

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 bg-background-secondary/30">
      <div className="section-container">
        <SectionHeading
          title="Skills & Technologies"
          subtitle="Technologies I work with to build robust solutions"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryOrder.map((category, categoryIndex) => {
            const config = categoryConfig[category]
            const Icon = config.icon
            const skills = getSkillsByCategory(category)

            if (skills.length === 0) return null

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                className="glass-card hover:scale-[1.02] transition-transform duration-300"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className={cn('p-2 rounded-lg bg-background-tertiary', config.color)}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-semibold text-foreground">
                    {config.label}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: categoryIndex * 0.1 + skillIndex * 0.05,
                      }}
                      className={cn(
                        'px-3 py-1.5 text-sm rounded-md transition-colors',
                        skill.isPrimary
                          ? 'bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30'
                          : 'bg-background-tertiary text-foreground-muted border border-glass-border hover:border-foreground-subtle'
                      )}
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 flex items-center justify-center gap-6 text-sm"
        >
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-accent-cyan/15 border border-accent-cyan/30" />
            <span className="text-foreground-muted">Primary Skills</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-background-tertiary border border-glass-border" />
            <span className="text-foreground-muted">Familiar With</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

