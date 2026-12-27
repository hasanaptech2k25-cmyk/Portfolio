import { motion } from 'framer-motion'
export const Section = ({ id, title, intro, children }) => (
  <section id={id} className="mx-auto max-w-6xl px-5 py-24">
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <h2 className="text-4xl font-bold md:text-5xl">{title}</h2>
      {intro && <p className="mt-3 max-w-xl text-white/65">{intro}</p>}
      <div className="mt-10">{children}</div>
    </motion.div>
  </section>
)
export const SmartLink = ({ href, children, className = 'btn ghost' }) =>
  href ? <a className={className} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{children}</a>
    : <span className={`${className} cursor-not-allowed opacity-45`} title="Link not added yet">{children} (soon)</span>
