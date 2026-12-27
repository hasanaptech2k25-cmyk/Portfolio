import { useState } from 'react'
import { Mail, Send } from 'lucide-react'
import { Section, SmartLink } from '../components/ui'
import { site } from '../data/site'
import SocialLinks from '../components/SocialLinks'

export default function Contact() {
  const [status, setStatus] = useState('')
  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (site.formEndpoint) {
      setStatus('Sending...')
      try {
        const res = await fetch(site.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        if (!res.ok) throw new Error()
        form.reset(); setStatus('Message sent. Thank you!')
      } catch { setStatus('Message not sent. Please try again or email me.') }
    } else if (site.email) {
      const body = `${data.get('message')}\n\n${data.get('name')} (${data.get('email')})`
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(body)}`
      setStatus('Opening your email app. Press send there to deliver it.')
    } else setStatus('The form is not connected yet, so nothing was sent.')
  }
  return (
    <Section id="contact" title="Let's talk about your project">
      <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <form onSubmit={submit} className="glass grid gap-4 p-6 sm:grid-cols-2">
          {['name', 'email', 'subject'].map((f) => (
            <label key={f} className={`capitalize ${f === 'subject' ? 'sm:col-span-2' : ''}`}>{f}
              <input className="field mt-1" name={f} type={f === 'email' ? 'email' : 'text'} required />
            </label>
          ))}
          <label className="sm:col-span-2">Message<textarea className="field mt-1" name="message" rows="5" required /></label>
          <button className="btn primary sm:col-span-2"><Send size={18} />Send message</button>
          <p role="status" className="text-amber-200 sm:col-span-2">{status}</p>
        </form>
        <SocialLinks className="flex flex-col gap-3" />
      </div>
    </Section>
  )
}
