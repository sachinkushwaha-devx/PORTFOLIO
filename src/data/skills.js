import {
  siCss,
  siExpress,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMongodb,
  siNetlify,
  siNodedotjs,
  siPostman,
  siReact,
  siRender,
  siSass,
  siTailwindcss,
  siVercel,
} from 'simple-icons'

export const skillGroups = [
  {
    id: 'frontend',
    label: 'FRONTEND',
    technologies: [
      { name: 'JavaScript', icon: siJavascript },
      { name: 'React.js', icon: siReact },
      { name: 'HTML5', icon: siHtml5 },
      { name: 'CSS3', icon: siCss },
      { name: 'SCSS', icon: siSass },
      { name: 'Tailwind CSS', icon: siTailwindcss },
    ],
  },
  {
    id: 'backend',
    label: 'BACKEND',
    technologies: [
      { name: 'Node.js', icon: siNodedotjs },
      { name: 'Express.js', icon: siExpress },
    ],
  },
  {
    id: 'database',
    label: 'DATABASE',
    technologies: [{ name: 'MongoDB', icon: siMongodb }],
  },
  {
    id: 'tools',
    label: 'TOOLS',
    technologies: [
      { name: 'Git', icon: siGit },
      { name: 'GitHub', icon: siGithub },
      { name: 'Postman', icon: siPostman },
    ],
  },
  {
    id: 'deployment',
    label: 'DEPLOYMENT',
    technologies: [
      { name: 'Vercel', icon: siVercel },
      { name: 'Render', icon: siRender },
      { name: 'Netlify', icon: siNetlify },
    ],
  },
]
