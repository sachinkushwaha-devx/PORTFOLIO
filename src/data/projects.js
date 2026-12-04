import {
  siMongodb,
  siNodedotjs,
  siReact,
  siRender,
  siSass,
  siTailwindcss,
  siVercel,
} from 'simple-icons'

export const projects = [
  {
    number: '01',
    name: 'Team Sync — Team Collaboration Platform',
    description:
      'A responsive collaboration platform with a dashboard, task management, team collaboration and member management.',
    category: 'TEAM COLLABORATION',
    technologies: [
      { name: 'React.js', icon: siReact },
      { name: 'Tailwind CSS', icon: siTailwindcss },
      { name: 'Node.js', icon: siNodedotjs },
      { name: 'MongoDB', icon: siMongodb },
    ],
    deployments: [
      { name: 'Vercel', icon: siVercel },
      { name: 'Render', icon: siRender },
    ],
    liveUrl: 'https://team-sync-platform.vercel.app/',
  },
  {
    number: '02',
    name: 'macOS-Inspired Web Desktop',
    description:
      'A responsive macOS-inspired web desktop with a Dock, draggable windows, Finder, Calculator, Music Player and Settings.',
    category: 'INTERACTIVE WEB DESKTOP',
    technologies: [
      { name: 'React.js', icon: siReact },
      { name: 'SCSS', icon: siSass },
    ],
    deployments: [{ name: 'Vercel', icon: siVercel }],
    liveUrl: 'https://mac-os-psi-one.vercel.app/',
  },
]
