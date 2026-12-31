import { Footer } from './Footer'
import { IconArrowRight, IconGitHub, IconLinkedIn, IconMail, IconWhatsApp } from './Icons'
import './Contato.css'

const EMAIL = 'Alandsantos54@gmail.com'
const WHATSAPP_HREF = `https://wa.me/5574981215249?text=${encodeURIComponent(
  'Olá, Alan! Vi seu portfólio e gostaria de conversar.',
)}`

const CONTACTS = [
  {
    label: 'E-mail',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    Icon: IconMail,
    external: false,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/alan-santos-a27951347/',
    href: 'https://www.linkedin.com/in/alan-santos-a27951347/',
    Icon: IconLinkedIn,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'github.com/alansantos401',
    href: 'https://github.com/AlanSantos401',
    Icon: IconGitHub,
    external: true,
  },
] as const

export function Contato() {
  return (
    <section id="contato" className="contact-shell">
      <div className="contact-page">
        <div className="contact-grid">
          <section className="contact-copy fade-in" aria-labelledby="contact-title">
            <p className="eyebrow">Contato</p>
            <h2 id="contact-title" className="contact-copy__title">
              Vamos construir <span>algo incrível juntos?</span>
            </h2>
            <p className="contact-copy__text">
              Entre em contato comigo. Será um prazer conversar sobre seu projeto ou oportunidade!
            </p>
            <a
              className="btn btn--primary"
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconWhatsApp size={18} />
              <span>Fale comigo</span>
              <IconArrowRight size={18} />
            </a>
          </section>

          <ul className="contact-list fade-in" style={{ animationDelay: '80ms' }}>
            {CONTACTS.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a
                  className="contact-row"
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                >
                  <span className="contact-row__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="contact-row__text">
                    <span className="contact-row__label">{label}</span>
                    <span className="contact-row__value">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <blockquote className="contact-quote fade-in" style={{ animationDelay: '160ms' }}>
            <p>
              Código hoje.
              <br />
              Grandes conquistas
              <br />
              amanhã.
            </p>
            <svg
              className="contact-quote__line"
              viewBox="0 0 140 26"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 15C26 5 44 21 68 11c18-8 36 4 46 0 10-4 16-6 22-4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M20 22c22-7 44 3 68-4"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.5"
              />
            </svg>
          </blockquote>
        </div>
      </div>

      <Footer />
    </section>
  )
}
