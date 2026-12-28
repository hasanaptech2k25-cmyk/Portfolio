import { motion } from 'framer-motion'
import { User } from 'lucide-react'
import { site } from '../data/site'
export default function Hero() {
  return (
    <section id="home" className="relative">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-0 h-[36rem] w-[36rem] rounded-full bg-violet/25 blur-[140px]" />
      <div className="relative mx-auto grid min-h-[85vh] max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="text-lg text-violet">Hi, I'm {site.name}.</p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.05] sm:text-6xl">I Build Modern Websites That Help Businesses Grow.</h1>
          <p className="mt-6 max-w-lg text-lg text-white/65">Fast, responsive websites and React & Angular apps that make your business look credible and make it easy for customers to reach you.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn primary">View My Work</a>
            <a href="#contact" className="btn ghost">Hire Me</a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto aspect-[4/5] w-full max-w-sm rounded-t-full rounded-b-3xl bg-gradient-to-b from-violet to-electric/20 p-px shadow-[0_0_80px_rgb(139_92_246/.3)]">
          <div className="grid h-full place-items-center overflow-hidden rounded-t-full rounded-b-3xl bg-panel">
            {site.photo ? <img src={`${import.meta.env.BASE_URL}myself.jpeg`} alt={site.name} className="h-full w-full object-cover" />
              : <div className="text-center text-white/45"><User size={72} className="mx-auto" /><p>Your photo here</p></div>}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
