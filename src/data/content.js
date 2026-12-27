import { Smartphone, Atom, Rocket, Briefcase, RefreshCw, Bug, Code2 } from 'lucide-react'
export const skills = {
  Foundations: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript'],
  'Frameworks and styling': ['React.js', 'Angular', 'Tailwind CSS', 'Bootstrap'],
  Workflow: ['Git', 'GitHub', 'VS Code', 'Visual Studio'], // add 'MongoDB' only if you use it
}
export const services = [
  [Smartphone, 'Responsive Website Development', 'Sites that work well on phones, tablets and desktops.'],
  [Atom, 'React.js Website Development', 'Component-based interfaces that are easy to extend.'],
  [Rocket, 'Landing Page Design', 'A focused page that guides visitors to one action.'],
  [Briefcase, 'Business Website Development', 'A clear, credible home for your company online.'],
  [RefreshCw, 'Website Redesign', 'A fresher, more usable version of your current site.'],
  [Bug, 'Website Bug Fixing', 'Broken layouts and script errors traced and fixed.'],
  [Code2, 'Frontend Development', 'Your designs turned into accurate, clean code.'],
]
// image: '/shot.png' (in /public). demo and github: full URLs.
export const projects = [
  ['Restaurant Website', 'Menu, opening hours and reservation request layout.', ['React', 'Tailwind CSS']],
  ['SaaS Landing Page', 'Product page with features and pricing sections.', ['React', 'Framer Motion']],
  ['Online Store Front', 'Product grid with filtering and a cart concept.', ['JavaScript', 'CSS3']],
  ['Clinic Website', 'Services, doctor profiles and appointment enquiry.', ['HTML5', 'Bootstrap']],
].map(([name, description, tech]) => ({ name, description, tech, image: '', demo: '', github: '' }))
export const reasons = [
  ['Clean, maintainable code', 'Organised so it is easy to update.'],
  ['Responsive designs', 'Layouts planned for every screen size.'],
  ['Modern technologies', 'Current, well-supported tools.'],
  ['Attention to detail', 'Spacing, states and edge cases get checked.'],
  ['Client-focused communication', 'Clear updates and plain-language questions.'],
  ['On-time delivery', 'We agree on a realistic schedule and I work to it.'],
]
