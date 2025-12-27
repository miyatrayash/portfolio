'use client'

import { motion } from 'framer-motion'
import { Calendar, Code, Briefcase, Layers } from 'lucide-react'
import { resumeData } from '@/lib/data'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  calendar: Calendar,
  code: Code,
  briefcase: Briefcase,
  layers: Layers,
}

export default function Highlights() {
  const { highlights } = resumeData

  return (
    <section className="py-16 bg-background-secondary/30 border-y border-glass-border">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
        >
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon ? iconMap[highlight.icon] : Code
            return (
              <motion.div
                key={highlight.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 mb-4 bg-accent-cyan/10 rounded-xl group-hover:bg-accent-cyan/20 transition-colors">
                  <Icon className="w-6 h-6 text-accent-cyan" />
                </div>
                <p className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-1">
                  {highlight.value}
                </p>
                <p className="text-sm text-foreground-muted">
                  {highlight.label}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

