import { Download, Check } from 'lucide-react'
import { Section } from '../components/ui'
import { site } from '../data/site'
import { skills, services, reasons } from '../data/content'
export const About = () => (
  <Section id="about" title="About me">
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-4 text-lg text-white/70">
        <p>I'm {site.name}, a web developer who enjoys turning ideas into websites that are clear, quick and pleasant to use.</p>
        <p>I like the point where design meets code: getting details right so a page feels effortless to its visitors.</p>
        <div className="flex flex-wrap gap-3">
          <a href={`${import.meta.env.BASE_URL}Hasankhan.pdf`} target="_blank" rel="noopener noreferrer" className="btn primary">View CV</a>
          <a href={`${import.meta.env.BASE_URL}Hasankhan.docx`} download="Hasankhan.docx" className="btn ghost"><Download size={18} />Download Word</a>
        </div>
      </div>
      <div className="glass p-7">
        <h3 className="text-xl font-bold">How I solve client problems</h3>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-white/70">
          <li>Understand your business, visitors and goal.</li><li>Agree on scope, pages and timeline.</li>
          <li>Build in stages and share progress for feedback.</li><li>Test across screen sizes, then hand over.</li>
        </ol>
      </div>
    </div>
  </Section>
)
export const Skills = () => (
  <Section id="skills" title="Skills">
    <div className="grid gap-5 md:grid-cols-3 text-center">
      {Object.entries(skills).map(([group, list]) => (
        <div key={group} className="glass p-6">
          <h3 className="font-bold">{group}</h3>
          <ul className="mt-4 flex flex-wrap justify-center items-center gap-2 align-items-center">{list.map((s) => <li key={s} className="rounded-full border border-violet/40 bg-violet/10 px-4 py-1.5 transition hover:bg-violet/30">{s}</li>)}</ul>
        </div>
      ))}
    </div>
  </Section>
)
export const Services = () => (
  <Section id="services" title="Services" intro="Pick what you need, or describe the problem and I'll suggest an approach.">
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map(([Icon, title, text], i) => (
        <article key={title} className={`glass text-center p-6 transition hover:-translate-y-1 hover:border-violet/60 ${i === 0 ? 'sm:col-span-2 lg:col-span-3' : ''}`}>
          <div className="flex justify-center items-center gap-3">
            {(Array.isArray(Icon) ? Icon : [Icon]).map((Item, index) => (
              <>
                {index > 0 && <span className="text-white/100">&</span>}
                <Item key={index} className="text-violet" size={28} />
              </>
            ))}
          </div>
          <h3 className="mt-4 text-lg font-bold">{title}</h3>
          <p className="mt-2 text-white/60">{text}</p>
        </article>
      ))}
    </div>
  </Section>
)
export const Why = () => (
  <Section id="why" title="Why hire me?">
    <ul className="grid gap-x-12 md:grid-cols-2">
      {reasons.map(([t, d]) => (
        <li key={t} className="flex gap-4 border-t border-white/10 py-5">
          <Check className="shrink-0 text-violet" /><div><h3 className="font-bold">{t}</h3><p className="text-white/60">{d}</p></div>
        </li>
      ))}
    </ul>
  </Section>
)
