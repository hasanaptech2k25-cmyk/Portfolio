import { Section, SmartLink } from '../components/ui'
import { projects } from '../data/content'
export default function Projects() {
  return (
    <Section id="projects" title="Projects" intro="These are sample placeholders, not client work.">
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.name} className="glass group overflow-hidden transition hover:border-violet/60">
            <div className="aspect-video overflow-hidden bg-gradient-to-br from-violet/40 via-panel to-electric/30">
              {p.image ? <img loading="lazy" src={p.image} alt={`${p.name} screenshot`} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                : <div className="grid h-full place-items-center text-white/60">Screenshot placeholder</div>}
            </div>
            <div className="p-6">
              <span className="text-sm text-amber-300">Sample project</span>
              <h3 className="text-2xl font-bold">{p.name}</h3>
              <p className="mt-2 text-white/65">{p.description}</p>
              <p className="mt-3 text-sm text-violet">{p.tech.join(', ')}</p>
              <div className="mt-5 flex flex-wrap gap-3"><SmartLink href={p.demo} className="btn primary">Live Demo</SmartLink><SmartLink href={p.github}>GitHub</SmartLink></div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
