import myPhoto from '@/assets/images/myPhoto.webp'
import myCV from '@/assets/cv/M IRFANUL KALAM CHOWDHURY.pdf'

export const profile = {
  name: 'M Irfanul Kalam Chowdhury',
  short: 'Irfan Sifat',
  role: 'Tech Lead',
  company: 'Planet Education Networks',
  location: 'Bangladesh',
  email: 'msifat5@gmail.com',
  phone: '+8801718339135',
  photo: myPhoto,
  cv: myCV,
  headline: 'Tech Lead who ships with AI in the loop.',
  intro: 'I lead engineering teams and use agentic AI workflows to deliver reliable software faster, without cutting corners on review and quality.',
  // Shown in the hero and contact section. Edit or set to '' to hide.
  openTo: 'Open to Tech Lead and engineering leadership roles',
}

// "What I bring to a team" (section id: strengths)
export const strengths = [
  { icon: 'spark', name: 'Agentic AI Development', desc: 'I build with AI coding agents every day and set up the guardrails (planning, tests, human review) that let a whole team ship faster safely.' },
  { icon: 'users', name: 'Technical Leadership', desc: 'Architecture decisions, code reviews, coding standards and mentoring developers.' },
  { icon: 'flow', name: 'Delivery & Planning', desc: 'Scoping, planning and shipping, keeping stakeholders and engineers aligned.' },
  { icon: 'stack', name: 'Full-Stack Engineering', desc: 'Hands-on across backend, frontend and databases, from PHP and Laravel to Next.js and NestJS.' },
  { icon: 'cloud', name: 'Cloud & Deployment', desc: 'Deploying and running production services on AWS EC2.' },
  { icon: 'pen', name: 'Systems Design', desc: 'Data models, ERDs and flow diagrams before a line of code is written.' },
]

// Illustrative agent session shown in the hero terminal tile.
export const agentSession = [
  { type: 'cmd', text: 'agent plan "add invoice export"' },
  { type: 'info', text: 'reading codebase… 14 files' },
  { type: 'ok', text: '4-step plan drafted' },
  { type: 'cmd', text: 'agent build --tests' },
  { type: 'ok', text: '6 files changed · all tests passing' },
  { type: 'cmd', text: 'review --human' },
  { type: 'ok', text: 'approved · shipped to production' },
]

// How I work with AI agents (shown in the featured strengths tile)
export const process = ['Plan & scope', 'Build with AI', 'Review & test', 'Ship & iterate']

export const experience = [
  {
    role: 'Tech Lead',
    path: 'Senior PHP Developer → Tech Lead',
    company: 'Planet Education Networks',
    location: 'UK',
    period: 'Nov 2025 – Present',
    points: [
      'Joined as Senior PHP Developer, building and maintaining web applications with PHP, Laravel and MySQL.',
      'Promoted to Tech Lead, owning architecture and technical decisions for core web platforms.',
      'Run code reviews, mentor developers and set coding standards.',
      'Build with AI-assisted, agentic workflows on Next.js, NestJS, React and PostgreSQL.',
      'Manage and deploy services on AWS EC2 instances.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Azneo Limited',
    location: 'Bangladesh',
    period: 'Dec 2019 – Nov 2025',
    points: [
      'Built web applications and websites for clients across different industries.',
      'Developed DMAS, a document management and approval system, and a Learning Management System.',
      'Worked across the full stack, from database design to front-end delivery.',
    ],
  },
]

// Skills as tags (no self-rated percentages), strongest first in each group.
export const skillGroups = [
  { title: 'AI & Leadership', tags: ['Agentic AI workflows', 'AI-assisted code review', 'Technical leadership', 'Project management', 'Code review', 'Mentoring'] },
  { title: 'Backend', tags: ['PHP', 'Laravel', 'NestJS', 'MySQL', 'PostgreSQL', 'CodeIgniter'] },
  { title: 'Frontend', tags: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue', 'HTML', 'CSS'] },
  { title: 'Cloud, CMS & Design', tags: ['AWS EC2', 'WordPress', 'Moodle', 'Figma', 'Canva'] },
]

// Featured case studies (problem -> role -> outcome).
// TODO: these are written from the project names only. Replace with the real story and, ideally, a measurable outcome.
export const caseStudies = [
  {
    name: 'REL Motors CRM',
    client: 'REL Motors Limited',
    tags: ['Web Application', 'CRM'],
    problem: 'A car dealership needed one system to manage leads, sales and vehicle inventory.',
    role: 'Designed the database and built the application end to end.',
    outcome: 'Sales and inventory managed in a single CRM used by the sales team.',
  },
  {
    name: 'DMAS',
    client: 'Azneo Limited',
    tags: ['Web Application', 'Workflow'],
    problem: 'Documents needed structured, trackable approval instead of email chains.',
    role: 'Built the document management and multi-step approval workflow.',
    outcome: 'A single place to submit, review and approve documents with a clear audit trail.',
  },
  {
    name: 'Learning Management System',
    client: "Speaker's Council",
    tags: ['Web Application', 'LMS'],
    problem: 'Courses and learners needed to be managed and delivered online.',
    role: 'Built the platform for course delivery and learner management.',
    outcome: 'Learning delivered online through one platform.',
  },
]

export const projects = [
  { type: 'Web Application', name: 'Pedrollo CRM', desc: 'Sales management CRM.', client: 'Pedrollo nK Limited' },
  { type: 'Web Application', name: 'PNL CRM', desc: 'Sales management CRM.', client: 'PNL Holdings Limited' },
  { type: 'Web Application', name: 'Easy Appointment', desc: 'Patient appointment booking system.', client: 'Epic Health Care, CTG' },
  { type: 'Web Application', name: 'TODO App', desc: 'Personal task manager.', client: 'Personal project' },
  { type: 'Website', name: 'Subaru Bangladesh', desc: 'Brand website for Subaru in Bangladesh.', client: 'REL Motors Limited' },
  { type: 'Website', name: 'Holistic Healing 4 Life', desc: 'Wellness business website.', client: 'Holistic Healing 4 Life' },
  { type: 'Website', name: 'Azneo Limited', desc: 'Corporate website.', client: 'Azneo Limited' },
  { type: 'Website', name: 'Hill Plantation Limited', desc: 'Corporate website.', client: 'Hill Plantation Limited' },
]
