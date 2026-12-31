import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { asset } from '../lib/asset'
import {
  IconArrowRight,
  IconBolt,
  IconCap,
  IconChart,
  IconClose,
  IconCode,
  IconDiamond,
  IconHeart,
  IconRocket,
  IconTarget,
  IconUser,
} from './Icons'
import './About.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const PHOTO_PRIMARY = asset('assets/foto_sobre_mim.webp')
const PHOTO_FALLBACK = asset('assets/sobre-silhueta.svg')
const PHOTO_DIALOG = asset('assets/foto.webp')

const FEATURES = [
  { Icon: IconCode, label: 'Desenvolvimento Web e Mobile' },
  { Icon: IconBolt, label: 'Soluções Modernas e Escaláveis' },
  { Icon: IconTarget, label: 'Compromisso com Resultados' },
] as const

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [photoSrc, setPhotoSrc] = useState(PHOTO_PRIMARY)
  const [dialogOpen, setDialogOpen] = useState(false)

  // A "janelinha" da foto abre com GSAP (ScrollTrigger) conforme a seção entra na tela.
  useGSAP(
    () => {
      const element = sectionRef.current
      if (!element) return

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        element.style.setProperty('--open', '1')
        return
      }

      const state = { open: 0 }
      const tween = gsap.to(state, {
        open: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          start: 'top 82%',
          end: 'top 22%',
          scrub: true,
        },
        onUpdate: () => {
          element.style.setProperty('--open', state.open.toFixed(3))
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    },
    { scope: sectionRef },
  )

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (!dialogOpen) {
      if (dialog.open) dialog.close()
      return
    }

    if (!dialog.open) dialog.showModal()

    // Trava o scroll da página enquanto o modal estiver aberto.
    const scrollY = window.scrollY
    const bodyStyle = document.body.style
    const previous = {
      overflow: bodyStyle.overflow,
      position: bodyStyle.position,
      top: bodyStyle.top,
      width: bodyStyle.width,
    }

    bodyStyle.overflow = 'hidden'
    bodyStyle.position = 'fixed'
    bodyStyle.top = `-${scrollY}px`
    bodyStyle.width = '100%'

    return () => {
      if (dialog.open) dialog.close()
      bodyStyle.overflow = previous.overflow
      bodyStyle.position = previous.position
      bodyStyle.top = previous.top
      bodyStyle.width = previous.width

      // O site usa `scroll-behavior: smooth`; a volta precisa ser instantânea.
      const root = document.documentElement
      const previousBehavior = root.style.scrollBehavior
      root.style.scrollBehavior = 'auto'
      window.scrollTo({ top: scrollY, left: 0, behavior: 'instant' as ScrollBehavior })

      requestAnimationFrame(() => {
        window.scrollTo({ top: scrollY, left: 0, behavior: 'instant' as ScrollBehavior })
        root.style.scrollBehavior = previousBehavior
      })
    }
  }, [dialogOpen])

  return (
    <section id="sobre" className="about" ref={sectionRef}>
      <div className="about__card">
        <div className="about__content">
          <p className="about__eyebrow">
            <span className="about__eyebrow-line" aria-hidden="true" />
            Sobre mim
          </p>

          <h2 className="about__title">
            Apaixonado por <span>tecnologia e inovação</span>
          </h2>

          <p className="about__text">
            Sou desenvolvedor Full-Stack, com experiência em criação de sites, sistemas e
            aplicativos. Atualmente, estou focado em me especializar em React Native, Expo e
            tecnologias modernas para construir soluções que fazem a diferença.
          </p>

          <button type="button" className="about__cta" onClick={() => setDialogOpen(true)}>
            <span>Conheça mais sobre mim</span>
            <IconArrowRight size={16} />
          </button>
        </div>

        <ul className="about__features">
          {FEATURES.map(({ Icon, label }) => (
            <li key={label} className="about__feature">
              <span className="about__feature-icon" aria-hidden="true">
                <Icon size={22} />
              </span>
              <span className="about__feature-label">{label}</span>
            </li>
          ))}
        </ul>

        <div className="about__media">
          <div className="about__glow" aria-hidden="true" />
          <div className="about__window">
            <img
              src={photoSrc}
              alt="Alan dos Santos visto de costas, olhando para o horizonte da cidade"
              draggable={false}
              onError={() => setPhotoSrc(PHOTO_FALLBACK)}
            />
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="about-dialog"
        aria-labelledby="about-dialog-title"
        onClose={() => setDialogOpen(false)}
        onCancel={(event) => {
          event.preventDefault()
          setDialogOpen(false)
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) setDialogOpen(false)
        }}
      >
        <div className="about-dialog__inner">
          <div className="about-dialog__content">
            <p className="about-dialog__eyebrow">
              <span className="about-dialog__eyebrow-line" aria-hidden="true" />
              Sobre mim
            </p>

            <h2 id="about-dialog-title" className="about-dialog__title">
              <span className="about-dialog__title-first">Alan dos</span>{' '}
              <span className="about-dialog__title-accent">Santos</span>
            </h2>

            <p className="about-dialog__role">
              <IconCode size={22} />
              <span>Desenvolvedor Full-Stack</span>
            </p>

            <div className="about-dialog__bio">
              <div className="about-dialog__bio-item">
                <span className="about-dialog__bio-icon" aria-hidden="true">
                  <IconUser size={22} />
                </span>
                <p>
                  Olá! Meu nome é Alan dos Santos, tenho 29 anos. Sou um apaixonado por tecnologia,
                  jogos e criação de soluções que fazem a diferença.
                </p>
              </div>

              <div className="about-dialog__bio-item">
                <span className="about-dialog__bio-icon" aria-hidden="true">
                  <IconChart size={22} />
                </span>
                <p>
                  Estou em constante evolução, estudando e desenvolvendo projetos práticos para
                  aprimorar minhas habilidades nas tecnologias atuais do mercado.
                </p>
              </div>

              <div className="about-dialog__bio-item">
                <span className="about-dialog__bio-icon" aria-hidden="true">
                  <IconRocket size={22} />
                </span>
                <p>
                  Busco oportunidades para aplicar meus conhecimentos em projetos reais, aprender
                  com profissionais da área e contribuir com meu comprometimento, criatividade e
                  vontade de crescer.
                </p>
              </div>
            </div>

            <hr className="about-dialog__divider" />

            <div className="about-dialog__belief">
              <span className="about-dialog__bio-icon" aria-hidden="true">
                <IconDiamond size={22} />
              </span>
              <p>
                Acredito que a tecnologia tem o poder de transformar o mundo, e quero fazer parte
                dessa transformação.
              </p>
            </div>
          </div>

          <figure className="about-dialog__photo">
            <img
              src={PHOTO_DIALOG}
              alt="Alan dos Santos"
              draggable={false}
              onError={(event) => {
                event.currentTarget.onerror = null
                event.currentTarget.src = PHOTO_FALLBACK
              }}
            />
          </figure>

          <ul className="about-dialog__stats">
            <li className="about-dialog__stat">
              <span className="about-dialog__stat-icon" aria-hidden="true">
                <IconCode size={22} />
              </span>
              <strong>Desenvolvedor</strong>
              <span>Full-Stack</span>
            </li>
            <li className="about-dialog__stat">
              <span className="about-dialog__stat-icon" aria-hidden="true">
                <IconCap size={22} />
              </span>
              <strong>29 anos</strong>
              <span>de idade</span>
            </li>
            <li className="about-dialog__stat">
              <span className="about-dialog__stat-icon" aria-hidden="true">
                <IconRocket size={22} />
              </span>
              <strong>Sempre em</strong>
              <span>evolução</span>
            </li>
            <li className="about-dialog__stat">
              <span className="about-dialog__stat-icon" aria-hidden="true">
                <IconHeart size={22} />
              </span>
              <strong>Apaixonado</strong>
              <span>por tecnologia</span>
            </li>
          </ul>
        </div>

        <button
          type="button"
          className="about-dialog__close"
          onClick={() => setDialogOpen(false)}
          aria-label="Fechar"
        >
          <IconClose size={16} />
        </button>
      </dialog>
    </section>
  )
}
