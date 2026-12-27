import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import { SmartLink } from './components/ui'
import Hero from './sections/Hero'
import { About, Skills, Services, Why } from './sections/Info'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import { site, nav } from './data/site'
import SocialLinks from './components/SocialLinks'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main><Hero /><About /><Skills /><Services /><Projects /><Why /><Contact /></main>
      <footer className="border-t border-white/10 px-5 py-12 text-center text-white/60">
        <p className="font-display text-xl text-white">{site.name}</p><p>{site.title}</p>
        <nav className="my-5 flex flex-wrap justify-center gap-5">{nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}</nav>
        <SocialLinks className="flex flex-wrap justify-center gap-3" />
        <p className="mt-6 text-sm">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </footer>
    </MotionConfig>
  )
}
