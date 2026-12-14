import myPhoto from '@/assets/images/myPhoto.webp'
import myCV from '@/assets/cv/M IRFANUL KALAM CHOWDHURY.pdf'

export const profile = {
  name: 'M Irfanul Kalam Chowdhury',
  short: 'Irfan Sifat',
  role: 'Tech Lead & Project Manager',
  company: 'Planet Education Networks',
  location: 'Bangladesh',
  email: 'msifat5@gmail.com',
  phone: '+8801718339135',
  photo: myPhoto,
  cv: myCV,
  intro:
    'I lead teams and ship production software, combining years of hands-on PHP and full-stack experience with AI-assisted, agentic development workflows that help teams deliver faster without cutting corners.',
}

export const services = [
  { icon: 'spark', name: 'AI-Assisted Development', desc: 'Agentic coding workflows that speed up delivery while keeping code reviewed, tested and maintainable.' },
  { icon: 'stack', name: 'Full-Stack Web Apps', desc: 'Custom web applications, CRMs and internal tools with Next.js, NestJS, React, Laravel and Vue.' },
  { icon: 'users', name: 'Technical Leadership', desc: 'Architecture decisions, code reviews, mentoring and setting engineering standards.' },
  { icon: 'flow', name: 'Project Management', desc: 'Planning, scoping and delivery, keeping stakeholders and developers aligned.' },
  { icon: 'cloud', name: 'Cloud & Deployment', desc: 'Setting up, deploying and maintaining apps on AWS EC2.' },
  { icon: 'globe', name: 'Websites & WordPress', desc: 'Fast, responsive websites and WordPress builds and customization.' },
]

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

export const skillGroups = [
  {
    title: 'Agentic Stack',
    note: 'What I build with today, alongside AI coding agents.',
    tags: ['Next.js', 'NestJS', 'React', 'PostgreSQL', 'AWS EC2', 'TypeScript'],
  },
  {
    title: 'AI & Leadership',
    items: [
      { name: 'AI-assisted / agentic coding', level: 90 },
      { name: 'Technical leadership', level: 85 },
      { name: 'Project management', level: 85 },
    ],
  },
  {
    title: 'Full-Stack, CMS/LMS & Design',
    wide: true,
    items: [
      { name: 'PHP', level: 90 },
      { name: 'Laravel', level: 85 },
      { name: 'CodeIgniter', level: 85 },
      { name: 'MySQL', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'HTML', level: 85 },
      { name: 'CSS', level: 90 },
      { name: 'Vue', level: 70 },
      { name: 'WordPress', level: 80 },
      { name: 'Moodle', level: 80 },
      { name: 'Figma', level: 60 },
      { name: 'Canva', level: 80 },
    ],
  },
]

// TODO: replace the placeholder descriptions with real one-line summaries.
export const projects = [
  { type: 'Web Application', name: 'REL Motors CRM', desc: 'Sales and inventory CRM for a car dealership.', client: 'REL Motors Limited' },
  { type: 'Web Application', name: 'Pedrollo CRM', desc: 'Sales management CRM.', client: 'Pedrollo nK Limited' },
  { type: 'Web Application', name: 'PNL CRM', desc: 'Sales management CRM.', client: 'PNL Holdings Limited' },
  { type: 'Web Application', name: 'Learning Management System', desc: 'Online learning platform.', client: "Speaker's Council" },
  { type: 'Web Application', name: 'DMAS', desc: 'Document management and approval system.', client: 'Azneo Limited' },
  { type: 'Web Application', name: 'Easy Appointment', desc: 'Patient appointment booking system.', client: 'Epic Health Care, CTG' },
  { type: 'Web Application', name: 'TODO App', desc: 'Personal task manager.', client: 'Personal project' },
  { type: 'Website', name: 'Subaru Bangladesh', desc: 'Brand website for Subaru in Bangladesh.', client: 'REL Motors Limited' },
  { type: 'Website', name: 'Holistic Healing 4 Life', desc: 'Wellness business website.', client: 'Holistic Healing 4 Life' },
  { type: 'Website', name: 'Azneo Limited', desc: 'Corporate website.', client: 'Azneo Limited' },
  { type: 'Website', name: 'Hill Plantation Limited', desc: 'Corporate website.', client: 'Hill Plantation Limited' },
]
