import type { Skill } from '@/types'

export const skills: Skill[] = [
  // Row 1
  { id: 'js', name: 'JavaScript', abbr: 'JS', tint: '#FFF4C7', accent: '#E7C84B', icon: 'javascript', category: 'PROGRAMMING LANGUAGES', description: 'Building interactive web logic, async flows, and dynamic UI behavior across projects.' },
  { id: 'ts', name: 'TypeScript', abbr: 'TS', tint: '#DCEEFF', accent: '#3178C6', icon: 'typescript', category: 'PROGRAMMING LANGUAGES', description: 'Writing safer, scalable code with strong typing for React apps and tooling.' },
  { id: 'react', name: 'React', abbr: '⚛', tint: '#DFF7FB', accent: '#61DAFB', icon: 'react', category: 'FRONTEND & UI', description: 'Building interactive, component-driven web interfaces with smooth state and motion.' },
  { id: 'python', name: 'Python', abbr: 'Py', tint: '#DCEEFF', accent: '#4B8BBE', icon: 'python', category: 'PROGRAMMING LANGUAGES', description: 'Scripting, backend services, and automation for data and AI-powered workflows.' },
  { id: 'java', name: 'Java', abbr: 'Ja', tint: '#FFE3D6', accent: '#E76F51', icon: 'java', category: 'PROGRAMMING LANGUAGES', description: 'Developing robust object-oriented applications and backend systems with strong fundamentals.' },
  { id: 'html', name: 'HTML', abbr: 'H5', tint: '#FFE3D6', accent: '#E44D26', icon: 'html', category: 'FRONTEND & UI', description: 'Structuring semantic, accessible markup as the foundation of every web interface.' },
  { id: 'css', name: 'CSS', abbr: 'C3', tint: '#DCEEFF', accent: '#264DE4', icon: 'css', category: 'FRONTEND & UI', description: 'Crafting responsive layouts, visual systems, and polished animations with modern CSS.' },
  { id: 'gsap', name: 'GSAP', abbr: 'G', tint: '#E5F8EE', accent: '#88CE02', icon: 'gsap', category: 'ANIMATION & MOTION', description: 'Creating performant scroll, reveal, and interaction animations with precise timeline control.' },

  // Row 2
  { id: 'mern', name: 'MERN Stack', abbr: 'M', tint: '#E5F8EE', accent: '#68A063', icon: 'mern', category: 'FULL STACK', description: 'Building full-stack web apps using MongoDB, Express, React, and Node.js.' },
  { id: 'spring', name: 'Spring Boot', abbr: 'SB', tint: '#E5F8EE', accent: '#6DB33F', icon: 'spring', category: 'BACKEND', description: 'Creating production-ready Java backend services with clean APIs and configuration.' },
  { id: 'fastapi', name: 'FastAPI', abbr: 'FA', tint: '#DFF7F4', accent: '#009688', icon: 'fastapi', category: 'BACKEND', description: 'Building fast Python APIs with async support, validation, and clean endpoint design.' },
  { id: 'rest', name: 'REST APIs', abbr: 'API', tint: '#EDE4FF', accent: '#7C5CFC', icon: 'rest', category: 'BACKEND', description: 'Designing and consuming reliable HTTP APIs for web and desktop application features.' },
  { id: 'mongodb', name: 'MongoDB', abbr: 'DB', tint: '#E5F8EE', accent: '#4DB33D', icon: 'mongodb', category: 'DATABASES', description: 'Modeling flexible document data for fast, scalable application backends.' },
  { id: 'mongoose', name: 'Mongoose', abbr: 'MG', tint: '#FCE8E8', accent: '#880000', icon: 'mongoose', category: 'DATABASES', description: 'Managing MongoDB schemas, validation, and queries with a clean ODM layer.' },
  { id: 'firebase', name: 'Firebase', abbr: 'FB', tint: '#FFF0CC', accent: '#FFCA28', icon: 'firebase', category: 'CLOUD & BACKEND', description: 'Shipping auth, realtime data, and hosted features quickly for modern web apps.' },
  { id: 'vite', name: 'Vite', abbr: 'V', tint: '#EDE4FF', accent: '#646CFF', icon: 'vite', category: 'TOOLING', description: 'Using fast dev servers and optimized builds for modern React + TypeScript projects.' },

  // Row 3
  { id: 'git', name: 'Git', abbr: 'Git', tint: '#FFE3D6', accent: '#F05032', icon: 'git', category: 'VERSION CONTROL', description: 'Tracking changes, branching confidently, and keeping project history clean and reliable.' },
  { id: 'github', name: 'GitHub', abbr: 'GH', tint: '#ECECEC', accent: '#181717', icon: 'github', category: 'VERSION CONTROL', description: 'Collaborating on code, managing repositories, and shipping work through pull requests.' },
  { id: 'cloudflare', name: 'Cloudflare Pages', abbr: 'CF', tint: '#FFF0CC', accent: '#F38020', icon: 'cloudflare', category: 'CLOUD & DEPLOYMENT', description: 'Deploying fast static and frontend sites globally with simple, reliable workflows.' },
  { id: 'androidstudio', name: 'Android Studio', abbr: 'AS', tint: '#E5F8EE', accent: '#3DDC84', icon: 'androidstudio', category: 'TOOLS & IDEs', description: 'Building and testing Android apps with a full-featured mobile development environment.' },
  { id: 'chatgpt', name: 'ChatGPT', abbr: 'AI', tint: '#E5F8EE', accent: '#10A37F', icon: 'chatgpt', category: 'AI TOOLS', description: 'Accelerating ideation, debugging, and documentation while keeping engineering judgment central.' },
  { id: 'opencode', name: 'OpenCode', abbr: 'OC', tint: '#EDE4FF', accent: '#111111', icon: 'opencode', category: 'AI TOOLS', description: 'Using agentic coding workflows to navigate, edit, and verify code efficiently in projects.' },
  { id: 'tailwind', name: 'Tailwind CSS', abbr: 'TW', tint: '#DFF7FB', accent: '#06B6D4', icon: 'tailwind', category: 'FRONTEND & UI', description: 'Building responsive, consistent interfaces quickly with utility-first styling patterns.' },
  { id: 'postman', name: 'Postman', abbr: 'PM', tint: '#FFE3D6', accent: '#FF6C37', icon: 'postman', category: 'API TOOLS', description: 'Testing, debugging, and documenting APIs to ensure reliable integrations and behavior.' },
]
