// ========================================
// TYPE DEFINITIONS
// ========================================

export interface SocialLink {
  name: string
  url: string
  icon: string
}

export interface Skill {
  name: string
  category: SkillCategory
  isPrimary?: boolean
}

export type SkillCategory = 
  | 'backend' 
  | 'frontend' 
  | 'cloud' 
  | 'ai-ml' 
  | 'database' 
  | 'tools'

export interface Experience {
  id: string
  role: string
  company: string
  location?: string
  startDate: string
  endDate: string | 'Present'
  description: string
  highlights: string[]
  projects?: ExperienceProject[]
}

export interface ExperienceProject {
  name: string
  description: string
  technologies: string[]
  highlights: string[]
}

export interface Project {
  slug: string
  title: string
  tagline: string
  description: string
  impact: string
  category: ProjectCategory
  technologies: string[]
  featured: boolean
  links?: {
    live?: string
    github?: string
    caseStudy?: boolean
  }
  image?: string
  // Case study specific fields
  role?: string
  problem?: string
  approach?: string
  results?: string[]
  startDate?: string
  endDate?: string
}

export type ProjectCategory = 
  | 'backend' 
  | 'frontend' 
  | 'ai-ml' 
  | 'devops' 
  | 'fullstack'

export interface Education {
  degree: string
  institution: string
  location?: string
  startDate: string
  endDate: string
}

export interface Highlight {
  label: string
  value: string
  icon?: string
}

export interface PersonalInfo {
  name: string
  title: string
  tagline: string
  location: string
  email: string
  phone?: string
  about: string
  socials: SocialLink[]
}

export interface ResumeData {
  personal: PersonalInfo
  education: Education[]
  skills: Skill[]
  experiences: Experience[]
  projects: Project[]
  highlights: Highlight[]
}

// Contact Form Types
export interface ContactFormData {
  name: string
  email: string
  message: string
}

export type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

// Navigation Types
export interface NavItem {
  label: string
  href: string
  isExternal?: boolean
}

