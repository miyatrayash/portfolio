'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className={cn(
        'mb-12 md:mb-16',
        centered && 'text-center',
        className
      )}
    >
      <div className="inline-flex items-center gap-3 mb-4">
        <span className="h-px w-8 bg-accent-cyan" />
        <span className="text-accent-cyan font-mono text-sm">
          {'// '}
          {title.toLowerCase().replace(/\s/g, '_')}
        </span>
        <span className="h-px w-8 bg-accent-cyan" />
      </div>
      <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-foreground-muted max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

