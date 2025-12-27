import type { ResumeData, NavItem } from '@/types'

// ========================================
// SITE CONFIGURATION
// ========================================

export const siteConfig = {
  name: 'Yash Miyatra',
  title: 'Yash Miyatra | Software Engineer',
  description: 'Software Engineer specializing in backend systems, microservices, and AI-powered solutions. Expert in Java/Spring Boot, Python, and cloud infrastructure.',
  url: 'https://miyatrayash.com',
  ogImage: '/og-image.png',
  resumePath: '/resume.pdf',  // Place your resume at public/resume.pdf
  keywords: ['Software Engineer', 'Backend Developer', 'Java', 'Spring Boot', 'Python', 'AI/ML', 'Microservices', 'AWS'],
}

// ========================================
// NAVIGATION
// ========================================

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

// ========================================
// RESUME DATA
// ========================================

export const resumeData: ResumeData = {
  personal: {
    name: 'Yash Miyatra',
    title: 'Software Engineer',
    tagline: 'Building scalable backend systems & AI-powered solutions',
    location: 'Jamnagar, Gujarat, India',
    email: 'miyatrayash@gmail.com',
    phone: '8000488809',
    about: `Software Engineer with expertise in building robust backend systems, microservices architectures, and AI-enabled solutions. I specialize in Java/Spring Boot, Python, and cloud infrastructure, with a focus on delivering high-impact features that drive business outcomes. Passionate about clean code, performance optimization, and solving complex technical challenges.`,
    socials: [
      {
        name: 'GitHub',
        url: 'https://github.com/miyatrayash',
        icon: 'github',
      },
      {
        name: 'LinkedIn',
        url: 'https://linkedin.com/in/miyatrayash',
        icon: 'linkedin',
      },
      {
        name: 'Email',
        url: 'mailto:miyatrayash@gmail.com',
        icon: 'mail',
      },
    ],
  },

  education: [
    {
      degree: 'Bachelor of Technology in Computer Engineering',
      institution: 'Dharmsinh Desai University',
      location: 'Nadiad, Gujarat',
      startDate: 'Aug 2019',
      endDate: 'May 2023',
    },
  ],

  skills: [
    // Backend
    { name: 'Java', category: 'backend', isPrimary: true },
    { name: 'Spring Boot', category: 'backend', isPrimary: true },
    { name: 'Golang', category: 'backend', isPrimary: false },
    { name: 'TypeScript', category: 'backend', isPrimary: true },
    { name: 'Node.js', category: 'backend', isPrimary: true },
    { name: 'REST APIs', category: 'backend', isPrimary: true },
    { name: 'Microservices', category: 'backend', isPrimary: true },
    { name: 'MyBatis', category: 'backend', isPrimary: false },
    
    // Frontend
    { name: 'React', category: 'frontend', isPrimary: true },
    { name: 'Angular', category: 'frontend', isPrimary: false },
    { name: 'Next.js', category: 'frontend', isPrimary: false },
    
    // Database
    { name: 'PostgreSQL', category: 'database', isPrimary: true },
    { name: 'TimescaleDB', category: 'database', isPrimary: false },
    { name: 'Redis', category: 'database', isPrimary: true },
    
    // Cloud & DevOps
    { name: 'AWS', category: 'cloud', isPrimary: true },
    { name: 'Docker', category: 'cloud', isPrimary: true },
    { name: 'Terraform', category: 'cloud', isPrimary: false },
    { name: 'CI/CD', category: 'cloud', isPrimary: true },
    { name: 'AWS Lambda', category: 'cloud', isPrimary: false },
    
    // AI & ML
    { name: 'Python', category: 'ai-ml', isPrimary: true },
    { name: 'LangChain', category: 'ai-ml', isPrimary: true },
    { name: 'LangGraph', category: 'ai-ml', isPrimary: true },
    { name: 'OpenAI GPT', category: 'ai-ml', isPrimary: false },
    
    // Tools
    { name: 'Kafka', category: 'tools', isPrimary: false },
    { name: 'Apache POI', category: 'tools', isPrimary: false },
    { name: 'Liquibase', category: 'tools', isPrimary: false },
    { name: 'Git', category: 'tools', isPrimary: true },
  ],

  experiences: [
    {
      id: 'jeavio-swe',
      role: 'Software Engineer',
      company: 'Jeavio',
      location: 'Remote',
      startDate: 'May 2024',
      endDate: 'Present',
      description: 'Building enterprise-grade microservices and AI-powered solutions for telecom and network management domains.',
      highlights: [
        'Architected and delivered Audit Centralization Microservice handling compliance reporting for enterprise telecom clients',
        'Designed AI-enabled SQL Query Agent enabling natural language queries on network incident data',
        'Improved query performance by implementing PostgreSQL triggers, GIN indexes on JSONB columns',
      ],
      projects: [
        {
          name: 'Audit Centralization Microservice',
          description: 'Enterprise audit trail system for Telecom Expense Management',
          technologies: ['Java 21', 'Spring Boot 3.x', 'PostgreSQL', 'MyBatis', 'Apache POI', 'Liquibase'],
          highlights: [
            'Built Audit Category and Product Audit Category modules with REST APIs, services, DAOs, and MyBatis mappers',
            'Created dynamic Excel report generation with configurable columns and timezone support',
            'Implemented audit history tracking with PostgreSQL triggers and GIN indexes on JSONB',
            'Enhanced SQL query validation using JSqlParser with structured error handling',
          ],
        },
        {
          name: 'AI-Enabled SQL Query Agent',
          description: 'Natural language to SQL conversion for Network Incident Management',
          technologies: ['Python', 'LangGraph', 'LangChain', 'OpenAI GPT', 'PostgreSQL', 'TimescaleDB', 'Docker'],
          highlights: [
            'Designed multi-node StateGraph workflow with intent recognition and dynamic SQL generation',
            'Implemented entity resolution and domain-specific screening rules with SQL injection protection',
            'Enabled NL-to-SQL conversion supporting multi-table queries for a leading NaaS provider',
          ],
        },
      ],
    },
    {
      id: 'jeavio-associate',
      role: 'Associate Software Engineer',
      company: 'Jeavio',
      location: 'Remote',
      startDate: 'May 2023',
      endDate: 'May 2024',
      description: 'Developed full-stack applications and AI-powered integrations with focus on performance optimization.',
      highlights: [
        'Built Resource Management Application using React, TypeScript, Node.js with PostgreSQL',
        'Developed ChatGPT-powered Slack bot with Redis caching and AWS Lambda serverless architecture',
        'Followed Agile methodology with CI/CD automation and rigorous code reviews',
      ],
      projects: [],
    },
    {
      id: 'jeavio-intern',
      role: 'Software Engineering Intern',
      company: 'Jeavio',
      location: 'Remote',
      startDate: 'Dec 2022',
      endDate: 'May 2023',
      description: 'Contributed to enterprise applications and gained experience in cloud infrastructure.',
      highlights: [
        'Developed Resource Management Application modules improving scalability and performance',
        'Managed AWS infrastructure and supported CI/CD pipelines',
        'Maintained high code quality through active reviews and best practices adherence',
      ],
      projects: [],
    },
  ],

  projects: [
    {
      slug: 'audit-centralization',
      title: 'Audit Centralization Microservice',
      tagline: 'Enterprise audit trail system for telecom compliance',
      description: 'A comprehensive microservice handling audit trail management, compliance reporting, and dynamic report generation for Telecom Expense Management systems.',
      impact: 'Enabled real-time compliance tracking and automated reporting for enterprise telecom clients',
      category: 'backend',
      technologies: ['Java 21', 'Spring Boot 3.x', 'PostgreSQL', 'MyBatis', 'Apache POI', 'Liquibase'],
      featured: true,
      links: {
        caseStudy: true,
      },
      role: 'Lead Backend Developer',
      problem: 'Enterprise clients needed a centralized system to track audit trails across multiple services with configurable reporting capabilities and compliance requirements.',
      approach: 'Designed a modular microservice architecture with PostgreSQL triggers for automatic audit logging, JSONB columns for flexible data storage, and Apache POI for dynamic Excel generation.',
      results: [
        'Reduced manual compliance reporting time by 80% through automated Excel generation',
        'Achieved sub-100ms query performance using GIN indexes on JSONB audit data',
        'Enabled multi-tenant configurations supporting various client audit requirements',
      ],
      startDate: 'Jun 2024',
      endDate: 'Present',
    },
    {
      slug: 'sql-query-agent',
      title: 'AI-Enabled SQL Query Agent',
      tagline: 'Natural language to SQL for network incident management',
      description: 'An intelligent agent that converts natural language questions into optimized SQL queries for network incident analysis and real-time device monitoring.',
      impact: 'Enabled non-technical users to query complex network data using plain English',
      category: 'ai-ml',
      technologies: ['Python', 'LangGraph', 'LangChain', 'OpenAI GPT', 'PostgreSQL', 'TimescaleDB', 'Docker'],
      featured: true,
      links: {
        caseStudy: true,
      },
      role: 'AI/Backend Developer',
      problem: 'Network operations teams needed to query incident data without writing SQL, while maintaining security and query optimization for time-series data.',
      approach: 'Built a multi-node StateGraph workflow using LangGraph with intent recognition, entity resolution, and domain-specific SQL generation with injection protection.',
      results: [
        'Achieved 95% accuracy on supported query patterns with intelligent fallback handling',
        'Reduced average query time for ops teams from minutes to seconds',
        'Deployed secure NL-to-SQL pipeline for a leading Network-as-a-Service provider',
      ],
      startDate: 'Aug 2024',
      endDate: 'Dec 2024',
    },
    {
      slug: 'resource-management',
      title: 'Resource Management Application',
      tagline: 'Full-stack resource allocation and tracking system',
      description: 'A comprehensive resource management system for tracking team allocations, project assignments, and availability with real-time updates.',
      impact: 'Streamlined resource allocation process reducing scheduling conflicts by 60%',
      category: 'fullstack',
      technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'Redis'],
      featured: true,
      links: {},
      role: 'Full-Stack Developer',
      problem: 'Manual resource tracking led to scheduling conflicts and underutilization of team capacity.',
      approach: 'Built a responsive React frontend with Node.js backend, Redis caching for real-time updates, and PostgreSQL for reliable data persistence.',
      results: [
        'Reduced scheduling conflicts by 60% through real-time availability tracking',
        'Improved page load times by 40% using Redis caching layer',
        'Deployed on AWS with auto-scaling for peak usage periods',
      ],
      startDate: 'May 2023',
      endDate: 'May 2024',
    },
    {
      slug: 'chatgpt-slack-bot',
      title: 'ChatGPT Slack Bot',
      tagline: 'AI assistant for workplace productivity',
      description: 'An intelligent Slack bot powered by ChatGPT with conversation caching and serverless architecture.',
      impact: 'Increased team productivity by providing instant AI assistance within Slack',
      category: 'ai-ml',
      technologies: ['Node.js', 'OpenAI API', 'AWS Lambda', 'Redis', 'Slack API'],
      featured: false,
      links: {},
    },
    {
      slug: 'mitram',
      title: 'Mitram: Event Registration System',
      tagline: 'Secure registration and entry system for 2,000+ attendees',
      description: 'A web application for Navaratri event registration and UPI payments, handling secure check-in for large-scale events.',
      impact: 'Successfully managed registration and entry for 2,000+ attendees',
      category: 'fullstack',
      technologies: ['React', 'Node.js', 'MongoDB', 'AWS Amplify', 'EC2'],
      featured: false,
      links: {},
      startDate: 'Oct 2020',
      endDate: 'Oct 2020',
    },
  ],

  highlights: [
    {
      label: 'Years Experience',
      value: '2.5+',
      icon: 'calendar',
    },
    {
      label: 'Focus Area',
      value: 'Backend & AI/ML',
      icon: 'code',
    },
    {
      label: 'Current Role',
      value: 'Software Engineer',
      icon: 'briefcase',
    },
    {
      label: 'Tech Stack',
      value: 'Java, Python, TypeScript',
      icon: 'layers',
    },
  ],
}

// ========================================
// HELPER FUNCTIONS
// ========================================

export function getFeaturedProjects() {
  return resumeData.projects.filter(p => p.featured)
}

export function getProjectBySlug(slug: string) {
  return resumeData.projects.find(p => p.slug === slug)
}

export function getSkillsByCategory(category: string) {
  return resumeData.skills.filter(s => s.category === category)
}

export function getAllProjectSlugs() {
  return resumeData.projects.map(p => p.slug)
}

// Social helpers
export function getSocialUrl(name: 'github' | 'linkedin' | 'email') {
  const social = resumeData.personal.socials.find(s => s.icon === name || s.name.toLowerCase() === name)
  return social?.url || ''
}

export function getSocialUsername(name: 'github' | 'linkedin') {
  const social = resumeData.personal.socials.find(s => s.icon === name || s.name.toLowerCase() === name)
  if (!social?.url) return ''
  
  // Extract username from URL
  const url = social.url
  if (name === 'github') {
    return url.replace('https://github.com/', '')
  }
  if (name === 'linkedin') {
    return url.replace('https://linkedin.com/in/', '')
  }
  return ''
}

// Current company helper
export function getCurrentCompany() {
  const currentExp = resumeData.experiences.find(exp => exp.endDate === 'Present')
  return currentExp?.company || ''
}

export function getCurrentRole() {
  const currentExp = resumeData.experiences.find(exp => exp.endDate === 'Present')
  return currentExp?.role || resumeData.personal.title
}
