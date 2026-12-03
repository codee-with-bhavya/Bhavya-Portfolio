import type { Project } from '@/types'

export const projects: Project[] = [
  {
    n: '01',
    kind: 'Desktop AI App',
    title: 'NeuroDesk',
    desc: 'A desktop app that runs 1300+ AI models entirely offline on your own hardware — your library, your machine, nothing leaves your PC. No internet, cloud services, or account setup required.',
    tech: ['Go', 'Electron', 'React', 'Inno Setup'],
    img: '/images/projects_full%201.png',
    pos: 'center center',
    code: 'https://github.com/codee-with-bhavya/NeuroDesk',
    live: 'https://github.com/codee-with-bhavya/NeuroDesk',
  },
  {
    n: '02',
    kind: 'Music Streaming',
    title: 'Musify',
    desc: 'A self-hosted, ad-free music streaming web app with a clean, responsive interface for discovering and listening to music — built with a FastAPI backend and vanilla JavaScript frontend.',
    tech: ['Python', 'FastAPI', 'JavaScript', 'HTTP Streaming'],
    img: '/images/projects_full%202.png',
    pos: 'center center',
    code: 'https://github.com/codee-with-bhavya/Musify',
    live: 'https://musify.bhavyagoyal.workers.dev/',
  },
  {
    n: '03',
    kind: 'Creative Web Experiment',
    title: 'Glyph-Face',
    desc: 'Turn any photo into a living portrait made of text characters. It breathes, blinks, and follows your cursor — built with pure HTML, CSS, and JavaScript.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    img: '/images/projects_full%203.png',
    pos: 'center center',
    code: 'https://github.com/codee-with-bhavya/Glyph-Face',
    live: 'https://glyph-face.bhavyagoyal.workers.dev/',
  },
]
