'use client'

import Link from 'next/link'
import { Home, ArrowLeft, FileSearch } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        {/* 404 Display */}
        <div className="relative mb-8">
          <span className="text-[10rem] md:text-[14rem] font-heading font-bold text-background-secondary select-none">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <FileSearch className="w-20 h-20 md:w-28 md:h-28 text-accent-cyan opacity-50" />
          </div>
        </div>

        {/* Terminal-style message */}
        <div className="glass-card !p-0 mb-8 text-left font-mono text-sm overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 bg-background-tertiary border-b border-glass-border">
            <div className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className="text-xs text-foreground-muted ml-2">terminal</span>
          </div>
          <div className="p-4 space-y-2">
            <p className="text-foreground-subtle">$ find . -name &quot;requested-page&quot;</p>
            <p className="text-red-400">Error: Page not found in filesystem</p>
            <p className="text-foreground-muted">
              <span className="text-accent-cyan">Suggestion:</span> Navigate to a valid route
            </p>
            <p className="text-foreground-subtle flex items-center">
              <span className="text-accent-cyan">❯</span>
              <span className="cursor-blink ml-1" />
            </p>
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
          Page Not Found
        </h1>
        <p className="text-foreground-muted mb-8">
          Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-accent-cyan text-background rounded-lg hover:bg-accent-cyan/90 transition-all"
          >
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium border border-glass-border rounded-lg text-foreground hover:border-accent-cyan/50 hover:bg-accent-cyan/5 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  )
}

