import { Mail } from 'lucide-react'
import { FaLinkedin, FaGithub, FaWhatsapp } from 'react-icons/fa6'
import { SiFiverr } from 'react-icons/si'
import { SmartLink } from './ui'
import { site } from '../data/site'

const icons = { Fiverr: SiFiverr, LinkedIn: FaLinkedin, GitHub: FaGithub, WhatsApp: FaWhatsapp }

export default function SocialLinks({ className }) {
  return (
    <div className={className}>
      <SmartLink href={site.email && `mailto:${site.email}`} className="btn primary">
        <Mail size={18} />Email me
      </SmartLink>
      {Object.entries(site.links).map(([label, url]) => {
        const Icon = icons[label]
        return (
          <SmartLink key={label} href={url} className="btn primary">
            {Icon && <Icon size={label === 'Fiverr' ? 26 : 18} />}{label}
          </SmartLink>
        )
      })}
    </div>
  )
}