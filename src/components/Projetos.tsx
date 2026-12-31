import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { PROJECTS, type Project } from '../data/projects'
import { asset } from '../lib/asset'
import { IconArrowRight, IconExternal, IconGitHub } from './Icons'
import { ProjectDialog } from './ProjectDialog'
import './Projetos.css'

const COUNT = PROJECTS.length
/** Cópias da lista para o carrossel vertical infinito (a do meio é a "real"). */
const COPIES = 3
/** Posição inicial: primeiro item da cópia do meio. */
const MIDDLE = COUNT
const AUTOPLAY_MS = 5200
const SLIDE_DURATION = 0.65

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function displayUrl(project: Project): string {
  const href = project.demo?.href ?? project.repos[0]?.href ?? ''
  return href.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '')
}

/** No celular (≤767px) o item ativo fica no topo da janela; no tablet/desktop fica centralizado. */
const STACKED_QUERY = '(max-width: 767px)'
const STACKED_TOP = 6

/** Mantém o índice visual dentro da cópia do meio (loop infinito). */
function normalizeIndex(index: number): number {
  if (index >= 2 * COUNT) return index - COUNT
  if (index < COUNT) return index + COUNT
  return index
}

export function Projetos() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [hoveredMedia, setHoveredMedia] = useState(false)
  const [dialogProject, setDialogProject] = useState<Project | null>(null)
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion)
  const [pageVisible, setPageVisible] = useState(true)

  const trackRef = useRef<HTMLUListElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const visualIndexRef = useRef(MIDDLE)
  const progressTweenRef = useRef<gsap.core.Tween | null>(null)
  const advanceRef = useRef<() => void>(() => {})

  const paused = hoveredMedia || dialogProject !== null || !pageVisible

  const activeProject = PROJECTS[activeIndex]
  const siteHref = activeProject.demo?.href ?? activeProject.repos[0]?.href ?? '#'
  const siteLabel = activeProject.demo ? 'Ver o site' : 'Ver no GitHub'

  /** Deslocamento para deixar o item `index` (DOM) no topo (mobile) ou centralizado na janela. */
  const centerY = (items: NodeListOf<HTMLElement>, track: HTMLElement, index: number) => {
    const item = items[index]
    const viewport = viewportRef.current
    if (!item || !viewport) return 0
    const itemTop = item.getBoundingClientRect().top - track.getBoundingClientRect().top
    if (window.matchMedia(STACKED_QUERY).matches) return STACKED_TOP - itemTop
    return (viewport.clientHeight - item.offsetHeight) / 2 - itemTop
  }

  /** Leva o carrossel até o item `target` (índice no DOM, 0..3*COUNT-1). */
  const moveTrack = useCallback(
    (target: number, animate = true) => {
      const track = trackRef.current
      const viewport = viewportRef.current
      if (!track || !viewport) return
      // Focar um item pode fazer o navegador rolar o container (overflow: hidden); zera antes de medir.
      viewport.scrollTop = 0
      viewport.scrollLeft = 0
      const items = track.querySelectorAll<HTMLElement>('.showcase__item')
      if (!items[target]) return

      const nextProject = target % COUNT
      setActiveIndex(nextProject)

      gsap.killTweensOf(track)

      if (!animate || reducedMotion) {
        const norm = normalizeIndex(target)
        visualIndexRef.current = norm
        gsap.set(track, { y: centerY(items, track, norm) })
        return
      }

      visualIndexRef.current = target
      gsap.to(track, {
        y: centerY(items, track, target),
        duration: SLIDE_DURATION,
        ease: 'power3.out',
        overwrite: 'auto',
        onComplete: () => {
          const norm = normalizeIndex(target)
          if (norm !== target) {
            visualIndexRef.current = norm
            gsap.set(track, { y: centerY(items, track, norm) })
          }
        },
      })
    },
    [reducedMotion],
  )

  // Autoplay: avança um item quando a barra de progresso termina.
  advanceRef.current = () =>
    moveTrack(normalizeIndex(visualIndexRef.current) + 1, true)

  // Posição inicial + recentralização em resize / mudança de layout.
  useLayoutEffect(() => {
    const track = trackRef.current
    const viewport = viewportRef.current
    if (!track || !viewport) return

    const recenter = () => {
      viewport.scrollTop = 0
      viewport.scrollLeft = 0
      const items = track.querySelectorAll<HTMLElement>('.showcase__item')
      const index = normalizeIndex(visualIndexRef.current)
      visualIndexRef.current = index
      gsap.killTweensOf(track)
      gsap.set(track, { y: centerY(items, track, index) })
    }

    recenter()
    const observer = new ResizeObserver(recenter)
    observer.observe(track)
    observer.observe(viewport)
    window.addEventListener('resize', recenter)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', recenter)
    }
  }, [])

  // O foco do teclado/mouse não pode deslocar a "janela" do carrossel.
  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const resetScroll = () => {
      if (viewport.scrollTop !== 0) viewport.scrollTop = 0
      if (viewport.scrollLeft !== 0) viewport.scrollLeft = 0
    }
    viewport.addEventListener('scroll', resetScroll)
    return () => viewport.removeEventListener('scroll', resetScroll)
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReducedMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // Barra de progresso do item ativo: quando completa, avança para o próximo.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const bars = track.querySelectorAll<HTMLElement>(
      `.showcase__item[data-project="${activeProject.slug}"] .showcase__progress`,
    )
    if (!bars.length) return

    gsap.killTweensOf(bars)
    gsap.set(bars, { scaleX: reducedMotion ? 1 : 0 })
    if (reducedMotion) return

    const state = { value: 0 }
    const tween = gsap.to(state, {
      value: 1,
      duration: AUTOPLAY_MS / 1000,
      ease: 'none',
      onUpdate: () => gsap.set(bars, { scaleX: state.value }),
      onComplete: () => advanceRef.current(),
    })
    progressTweenRef.current = tween
    if (paused) tween.pause()

    return () => {
      if (progressTweenRef.current === tween) progressTweenRef.current = null
      tween.kill()
    }
    // `paused` é tratado no efeito abaixo para pausar/retomar sem reiniciar o timer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeProject.slug, reducedMotion])

  // Pausa/retoma o timer (hover na foto, diálogo aberto ou aba em segundo plano).
  useEffect(() => {
    const tween = progressTweenRef.current
    if (!tween) return
    if (paused) {
      tween.pause()
    } else if (tween.progress() < 1) {
      tween.resume()
    }
  }, [paused])

  // Troca da foto do projeto com GSAP (crossfade + leve zoom).
  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const shots = stage.querySelectorAll<HTMLElement>('.showcase__shot')
    shots.forEach((shot, index) => {
      if (index === activeIndex) {
        shot.style.zIndex = '2'
        if (reducedMotion) {
          gsap.set(shot, { opacity: 1, scale: 1 })
        } else {
          gsap.fromTo(
            shot,
            { opacity: 0, scale: 1.06 },
            { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out', overwrite: 'auto' },
          )
        }
      } else {
        shot.style.zIndex = '1'
        gsap.to(shot, {
          opacity: 0,
          duration: reducedMotion ? 0 : 0.45,
          ease: 'power1.out',
          overwrite: 'auto',
        })
      }
    })
  }, [activeIndex, reducedMotion])

  return (
    <section id="projetos" className="page projects-page">
      <div className="page__inner">
        <header className="projects-head">
          <div className="projects-head__copy">
            <p className="eyebrow fade-in">Meus Projetos</p>
            <h2 className="page-title fade-in" style={{ animationDelay: '70ms' }}>
              Confira alguns dos <span>meus trabalhos</span>
            </h2>
            <p className="page-lead fade-in" style={{ animationDelay: '140ms' }}>
              Projetos que mostram minha evolução e o que posso construir para você.
              <br />
              Cada um com detalhes, tecnologias e links para o código e a versão online.
            </p>
          </div>

          <a
            className="projects-head__github fade-in"
            style={{ animationDelay: '200ms' }}
            href="https://github.com/AlanSantos401?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconGitHub size={16} />
            <span>Todos os repositórios</span>
            <IconArrowRight size={14} />
          </a>
        </header>

        <div className="showcase">
          {/* Foto do projeto ativo (moldura de navegador) */}
          <div
            className="showcase__media fade-in"
            style={{ animationDelay: '220ms' }}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setHoveredMedia(true)
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === 'mouse') setHoveredMedia(false)
            }}
          >
            <div className="showcase__frame">
              <div className="showcase__bar">
                <span className="showcase__dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="showcase__url" title={siteHref}>
                  {displayUrl(activeProject)}
                </span>
              </div>

              <div className="showcase__stage" ref={stageRef}>
                {PROJECTS.map((project, index) => (
                  <img
                    key={project.slug}
                    className={`showcase__shot${
                      index === activeIndex ? ' showcase__shot--active' : ''
                    }`}
                    src={asset(project.image)}
                    alt={`Prévia do projeto ${project.title}`}
                    draggable={false}
                    data-project={project.slug}
                  />
                ))}
                {activeProject.badge && (
                  <span className="showcase__badge">{activeProject.badge}</span>
                )}
              </div>

              <div className="showcase__overlay">
                <button
                  type="button"
                  className="showcase__open"
                  onClick={() => setDialogProject(activeProject)}
                >
                  <span>Ver projeto</span>
                  <IconArrowRight size={16} />
                </button>
                <a
                  className="showcase__site"
                  href={siteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteLabel}: ${activeProject.title} (abre em nova aba)`}
                >
                  <IconExternal size={15} />
                  <span className="showcase__site-label">{siteLabel}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Fila vertical de projetos (carrossel infinito) */}
          <div className="showcase__side fade-in" style={{ animationDelay: '300ms' }}>
            <div className="showcase__viewport" ref={viewportRef}>
              <ul className="showcase__track" ref={trackRef}>
                {Array.from({ length: COPIES }, (_, copy) =>
                  PROJECTS.map((project, index) => {
                    const domIndex = copy * COUNT + index
                    const active = index === activeIndex
                    const hiddenCopy = copy !== 1
                    return (
                      <li key={`${copy}-${project.slug}`} aria-hidden={hiddenCopy || undefined}>
                        <button
                          type="button"
                          className={`showcase__item${active ? ' showcase__item--active' : ''}`}
                          data-project={project.slug}
                          tabIndex={hiddenCopy ? -1 : 0}
                          aria-current={active && !hiddenCopy ? 'true' : undefined}
                          onClick={() => moveTrack(domIndex, true)}
                          onFocus={() => moveTrack(domIndex, true)}
                        >
                          <span className="showcase__item-title">{project.title}</span>
                          <span className="showcase__item-desc">{project.tagline}</span>
                          <span className="showcase__item-progress" aria-hidden="true">
                            <span className="showcase__progress" />
                          </span>
                        </button>
                      </li>
                    )
                  }),
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <ProjectDialog project={dialogProject} onClose={() => setDialogProject(null)} />
    </section>
  )
}
