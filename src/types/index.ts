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
  icon: string
  name: string
  cat: string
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
