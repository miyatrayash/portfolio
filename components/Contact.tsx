'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle, AlertCircle, Loader2, Mail, Linkedin, Github } from 'lucide-react'
import { resumeData, getSocialUrl, getSocialUsername } from '@/lib/data'
import type { ContactFormData, FormStatus } from '@/types'
import SectionHeading from './ui/SectionHeading'
import { cn } from '@/lib/utils'

export default function Contact() {
  const { personal } = resumeData
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const honeypotRef = useRef<HTMLInputElement>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Honeypot check
    if (honeypotRef.current?.value) {
      console.log('Bot detected')
      return
    }

    // Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error')
      setErrorMessage('Please fill in all fields')
      return
    }

    if (!validateEmail(formData.email)) {
      setStatus('error')
      setErrorMessage('Please enter a valid email address')
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    try {
      // Using Formspree - set NEXT_PUBLIC_FORMSPREE_ID in .env.local
      const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID
      if (!formspreeId) {
        throw new Error('Contact form not configured')
      }
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      })

      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        throw new Error('Failed to send message')
      }
    } catch {
      setStatus('error')
      setErrorMessage('Something went wrong. Please try again or email me directly.')
    }
  }

  const resetForm = () => {
    setStatus('idle')
    setErrorMessage('')
  }

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="section-container">
        <SectionHeading
          title="Get In Touch"
          subtitle="Have a project in mind or want to connect? I'd love to hear from you."
        />

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
                Let&apos;s work together
              </h3>
              <p className="text-foreground-muted">
                I&apos;m currently open to new opportunities and interesting projects.
                Whether you have a question or just want to say hi, I&apos;ll do my best
                to get back to you!
              </p>
            </div>

            {/* Direct Contact Options */}
            <div className="space-y-4">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-4 glass-card !p-4 hover:border-accent-cyan/50 transition-all group"
              >
                <div className="p-3 bg-accent-cyan/10 rounded-lg group-hover:bg-accent-cyan/20 transition-colors">
                  <Mail className="w-5 h-5 text-accent-cyan" />
                </div>
                <div>
                  <p className="text-sm text-foreground-muted">Email</p>
                  <p className="text-foreground font-medium">{personal.email}</p>
                </div>
              </a>

              <a
                href={getSocialUrl('linkedin')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass-card !p-4 hover:border-accent-cyan/50 transition-all group"
              >
                <div className="p-3 bg-accent-amber/10 rounded-lg group-hover:bg-accent-amber/20 transition-colors">
                  <Linkedin className="w-5 h-5 text-accent-amber" />
                </div>
                <div>
                  <p className="text-sm text-foreground-muted">LinkedIn</p>
                  <p className="text-foreground font-medium">{getSocialUsername('linkedin')}</p>
                </div>
              </a>

              <a
                href={getSocialUrl('github')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass-card !p-4 hover:border-accent-cyan/50 transition-all group"
              >
                <div className="p-3 bg-purple-500/10 rounded-lg group-hover:bg-purple-500/20 transition-colors">
                  <Github className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-foreground-muted">GitHub</p>
                  <p className="text-foreground font-medium">{getSocialUsername('github')}</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {status === 'success' ? (
              <div className="glass-card text-center !py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                  Message Sent!
                </h3>
                <p className="text-foreground-muted mb-6">
                  Thanks for reaching out. I&apos;ll get back to you soon!
                </p>
                <button
                  onClick={resetForm}
                  className="px-6 py-2.5 text-sm font-medium bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30 rounded-lg hover:bg-accent-cyan/20 transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card space-y-5">
                {/* Honeypot field */}
                <input
                  ref={honeypotRef}
                  type="text"
                  name="_gotcha"
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background-tertiary border border-glass-border rounded-lg text-foreground placeholder:text-foreground-subtle focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan/50 transition-all outline-none"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-background-tertiary border border-glass-border rounded-lg text-foreground placeholder:text-foreground-subtle focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan/50 transition-all outline-none"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-background-tertiary border border-glass-border rounded-lg text-foreground placeholder:text-foreground-subtle focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan/50 transition-all outline-none resize-none"
                    placeholder="Your message..."
                  />
                </div>

                {/* Error Message */}
                {status === 'error' && errorMessage && (
                  <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                    <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                    <p className="text-sm text-red-400">{errorMessage}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className={cn(
                    'w-full flex items-center justify-center gap-2 px-6 py-3.5 text-base font-medium rounded-lg transition-all',
                    status === 'submitting'
                      ? 'bg-accent-cyan/50 text-background cursor-not-allowed'
                      : 'bg-accent-cyan text-background hover:bg-accent-cyan/90 hover:shadow-[0_0_30px_rgba(0,217,255,0.3)]'
                  )}
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
