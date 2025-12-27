'use client'

import { motion } from 'framer-motion'
import { MapPin, GraduationCap, Mail, Terminal } from 'lucide-react'
import { resumeData, getCurrentCompany, getCurrentRole } from '@/lib/data'
import SectionHeading from './ui/SectionHeading'

export default function About() {
  const { personal, education } = resumeData
  const edu = education[0]
  const currentCompany = getCurrentCompany()
  const currentRole = getCurrentRole()

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="section-container">
        <SectionHeading
          title="About Me"
          subtitle="A brief introduction to who I am and what I do"
        />

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <p className="text-lg text-foreground-muted leading-relaxed">
              {personal.about}
            </p>
            <p className="text-foreground-muted leading-relaxed">
              Currently working at <span className="text-accent-cyan font-medium">{currentCompany}</span> as a{' '}
              {currentRole}, where I build enterprise-grade microservices and AI-powered solutions 
              for telecom and network management domains.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30 rounded-lg hover:bg-accent-cyan/20 transition-all"
              >
                <Mail className="w-4 h-4" />
                Get in touch
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-foreground-muted border border-glass-border rounded-lg hover:border-foreground-subtle hover:text-foreground transition-all"
              >
                View Experience →
              </a>
            </div>
          </motion.div>

          {/* Terminal-style Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card !p-0 overflow-hidden"
          >
            {/* Terminal Header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-background-tertiary border-b border-glass-border">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-xs font-mono text-foreground-muted ml-2">
                ~/yash/about.sh
              </span>
            </div>

            {/* Terminal Content */}
            <div className="p-5 font-mono text-sm space-y-4">
              <div className="flex items-start gap-3">
                <Terminal className="w-4 h-4 text-accent-cyan mt-0.5 shrink-0" />
                <div>
                  <span className="text-foreground-subtle">$ whoami</span>
                  <p className="text-foreground mt-1">{personal.name}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent-amber mt-0.5 shrink-0" />
                <div>
                  <span className="text-foreground-subtle">$ location</span>
                  <p className="text-foreground mt-1">{personal.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <GraduationCap className="w-4 h-4 text-accent-cyan mt-0.5 shrink-0" />
                <div>
                  <span className="text-foreground-subtle">$ education</span>
                  <p className="text-foreground mt-1">{edu.degree}</p>
                  <p className="text-foreground-muted text-xs">
                    {edu.institution} ({edu.endDate})
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-accent-amber mt-0.5 shrink-0" />
                <div>
                  <span className="text-foreground-subtle">$ contact</span>
                  <p className="text-accent-cyan mt-1">
                    <a href={`mailto:${personal.email}`} className="hover:underline">
                      {personal.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-glass-border">
                <span className="text-accent-cyan">❯</span>
                <span className="cursor-blink ml-1" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
