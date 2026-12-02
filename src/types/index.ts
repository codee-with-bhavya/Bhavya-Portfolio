export interface Project {
  n: string
  kind: string
  title: string
  desc: string
  tech: string[]
  img: string
  pos: string
  code: string
  live: string
}

export interface Skill {
  id: string
  name: string
  abbr: string
  /** Pastel LCD background */
  tint: string
  /** Accent used for ring/glow */
  accent: string
  /** Icon key mapped in component */
  icon: string
  /** Display category for readout eyebrow */
  category: string
  /** 1-2 line description for readout */
  description: string
}

export interface ExperienceItem {
  period: string
  tag: string
  title: string
  role: string
  skills: string[]
  tech: string[]
}

export interface JourneyChapter {
  n: string
  total: string
  cat: string
  title: string
  desc: string
  tags: string[]
  ghost: string
}
