import { useEffect, useState } from 'react'
import {
  IconClose,
  IconCode,
  IconHome,
  IconLayers,
  IconMail,
  IconMenu,
  IconUser,
} from './Icons'
import './Header.css'

const NAV = [
  { id: 'inicio', label: 'Início', Icon: IconHome },
  { id: 'projetos', label: 'Projetos', Icon: IconCode },
  { id: 'tecnologias', label: 'Tecnologias', Icon: IconLayers },
  { id: 'sobre', label: 'Sobre mim', Icon: IconUser },
  { id: 'contato', label: 'Contato', Icon: IconMail },
] as const

type NavId = (typeof NAV)[number]['id']

function initialSection(): NavId {
  const raw = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '')
  return NAV.some((item) => item.id === raw) ? (raw as NavId) : 'inicio'
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<NavId>(initialSection)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll spy: marca no menu a seção que está preenchendo a tela.
  useEffect(() => {
    const update = () => {
      const probe = window.innerHeight * 0.38
      let current: NavId = 'inicio'
      for (const { id } of NAV) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= probe) current = id
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = NAV[NAV.length - 1].id
      }
      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }

    document.body.classList.add('menu-aberto')
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      document.body.classList.remove('menu-aberto')
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      <div className="header__inner">
        <a
          className="brand"
          href="#inicio"
          aria-label="Alan dos Santos — início"
          onClick={() => {
            setActive('inicio')
            setOpen(false)
          }}
        >
          <span className="brand__mark" aria-hidden="true">
            AS
          </span>
          <span className="brand__divider" aria-hidden="true" />
          <span className="brand__name">Alan dos Santos</span>
        </a>

        <nav className="nav" aria-label="Navegação principal">
          {NAV.map(({ id, label, Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav__link${active === id ? ' nav__link--active' : ''}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => {
                setActive(id)
                setOpen(false)
              }}
            >
              <Icon size={18} />
              <span>{label}</span>
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <IconClose size={20} /> : <IconMenu size={20} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        className={`mobile-nav${open ? ' mobile-nav--open' : ''}`}
        aria-label="Navegação móvel"
        aria-hidden={!open}
      >
        {NAV.map(({ id, label, Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`mobile-nav__link${active === id ? ' mobile-nav__link--active' : ''}`}
            aria-current={active === id ? 'location' : undefined}
            onClick={() => {
              setActive(id)
              setOpen(false)
            }}
            tabIndex={open ? 0 : -1}
          >
            <Icon size={20} />
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </header>
  )
}
