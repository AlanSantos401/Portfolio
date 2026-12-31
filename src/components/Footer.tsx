import { IconGitHub, IconInstagram, IconLinkedIn } from './Icons'
import './Footer.css'

const SOCIALS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/alan-santos-a27951347/',
    Icon: IconLinkedIn,
  },
  { label: 'GitHub', href: 'https://github.com/AlanSantos401', Icon: IconGitHub },
  { label: 'Instagram', href: 'https://www.instagram.com/alan_santossan/', Icon: IconInstagram },
] as const

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__mark" aria-hidden="true">
            AS
          </span>
          <span className="footer__name">Alan dos Santos</span>
          <span className="footer__dot" aria-hidden="true">
            ·
          </span>
          <span className="footer__role">Desenvolvedor Full-Stack</span>
        </div>

        <p className="footer__copy">© 2026. Todos os direitos reservados.</p>

        <ul className="footer__socials">
          {SOCIALS.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                className="footer__social"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
              >
                <Icon size={17} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
