import { useEffect, useMemo, useRef, useState } from 'react'
import type { Project, ProjectTech } from '../data/projects'
import { asset } from '../lib/asset'
import {
  IconArrowLeft,
  IconCalendar,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconClose,
  IconDevices,
  IconExternal,
  IconGear,
  IconGitHub,
  IconGlobe,
  IconLayers,
  IconPhone,
  IconStar,
} from './Icons'
import './ProjectDialog.css'

type Props = {
  project: Project | null
  onClose: () => void
}

/** Quantidade de miniaturas exibidas embaixo da foto principal. */
const THUMB_COUNT = 4

/** Máximo de chips de tecnologia por vez: duas fileiras de cinco. */
const MAX_TECHS = 10
/** Chips que trocam por rodada quando o projeto tem mais de 10 tecnologias. */
const TECH_SWAPS = 2
/** Intervalo entre as trocas aleatórias. */
const TECH_ROTATE_MS = 2800

/**
 * Troca alguns chips por tecnologias que ainda não estão na tela.
 * É o mesmo efeito de rotação usado na página inicial.
 */
function rotateTechs(pool: ProjectTech[], current: ProjectTech[]): ProjectTech[] {
  const shown = new Set(current.map(([name]) => name))
  const spare = pool.filter(([name]) => !shown.has(name))
  if (!spare.length) return current

  const next = [...current]
  const slots = new Set<number>()
  const swaps = Math.min(TECH_SWAPS, spare.length, next.length)

  while (slots.size < swaps) {
    slots.add(Math.floor(Math.random() * next.length))
  }

  slots.forEach((slot) => {
    const [picked] = spare.splice(Math.floor(Math.random() * spare.length), 1)
    next[slot] = picked
  })

  return next
}

const RESPONSIVE_NOTE =
  'A interface é totalmente responsiva, adaptada para desktop, tablet e celular.'

function devicesLabel(project: Project): string {
  const devices = project.devices ?? ['web']
  const hasWeb = devices.includes('web')
  const hasApp = devices.includes('app')
  if (hasWeb && hasApp) return 'Web & Mobile'
  if (hasApp) return 'Mobile'
  return 'Web'
}

export function ProjectDialog({ project, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [shot, setShot] = useState(0)
  const [techs, setTechs] = useState<ProjectTech[]>([])

  // Mantém as 4 miniaturas; fotos ainda não cadastradas repetem a capa.
  const gallery = useMemo(() => {
    if (!project) return []
    const shots = project.gallery?.length ? project.gallery : [project.image]
    if (shots.length >= THUMB_COUNT) return shots
    return Array.from({ length: THUMB_COUNT }, (_, index) => shots[index] ?? project.image)
  }, [project])

  // Mostra no máximo 10 tecnologias por vez (5 em cima e 5 embaixo).
  useEffect(() => {
    if (!project) return
    setTechs(project.techs.slice(0, MAX_TECHS))
  }, [project])

  // Com mais de 10 tecnologias, as que sobram entram aleatoriamente na rotação.
  const rotates = (project?.techs.length ?? 0) > MAX_TECHS

  useEffect(() => {
    if (!project || !rotates) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setInterval(() => {
      setTechs((current) => rotateTechs(project.techs, current))
    }, TECH_ROTATE_MS)

    return () => window.clearInterval(timer)
  }, [project, rotates])

  const techRows = useMemo(
    () => [techs.slice(0, 5), techs.slice(5, MAX_TECHS)],
    [techs],
  )

  useEffect(() => {
    setShot(0)
  }, [project])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project && !dialog.open) {
      // Top layer: cobre o header, deixa o fundo inerte e usa o mesmo dim/blur do modal Sobre mim.
      dialog.showModal()
      dialog.querySelector<HTMLElement>('.project-dialog__scroll')?.scrollTo({ top: 0 })
      dialog.querySelector<HTMLElement>('.project-dialog__close')?.focus()
    }
    if (!project && dialog.open) dialog.close()
  }, [project])

  useEffect(() => {
    if (!project) return
    document.body.classList.add('dialog-aberto')
    return () => document.body.classList.remove('dialog-aberto')
  }, [project])

  // Esc fecha e Tab fica preso dentro do painel.
  useEffect(() => {
    if (!project) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const root = dialogRef.current
      if (!root) return
      const focusables = Array.from(
        root.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])'),
      ).filter((node) => node.offsetParent !== null)
      if (!focusables.length) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [project, onClose])

  const step = (direction: number) => {
    if (gallery.length < 2) return
    setShot((index) => (index + direction + gallery.length) % gallery.length)
  }

  const hasApp = project?.devices?.includes('app') ?? false

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      aria-modal="true"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') step(-1)
        if (event.key === 'ArrowRight') step(1)
      }}
    >
      {project && (
        <>
          <div
            className="project-dialog__backdrop"
            aria-hidden="true"
            onClick={onClose}
          />

          {/* Painel dividido em 3 divs em coluna: topo, conteúdo e rodapé */}
          <div className="project-dialog__panel">
            {/* 1ª div: voltar para projetos + fechar */}
            <div className="project-dialog__top">
              <button
                type="button"
                className="project-dialog__back"
                onClick={onClose}
              >
                <IconArrowLeft size={17} />
                <span>Voltar para projetos</span>
              </button>

              <button
                type="button"
                className="project-dialog__close"
                onClick={onClose}
                aria-label="Fechar detalhes do projeto"
              >
                <IconClose size={18} />
              </button>
            </div>

            {/* 2ª div: imagens à esquerda + informações do projeto à direita */}
            <div className="project-dialog__scroll">
              <div className="project-dialog__main">
                <div className="project-dialog__gallery">
                  <div className="project-dialog__stage">
                    <img
                      src={asset(gallery[shot])}
                      alt={`Prévia ${shot + 1} do projeto ${project.title}`}
                      draggable={false}
                    />
                    {project.badge && (
                      <span className="project-dialog__badge">{project.badge}</span>
                    )}
                  </div>

                  <div className="project-dialog__thumbs">
                    <button
                      type="button"
                      className="project-dialog__nav"
                      onClick={() => step(-1)}
                      aria-label="Foto anterior"
                    >
                      <IconChevronLeft size={18} />
                    </button>

                    <ul className="project-dialog__thumb-list">
                      {gallery.map((src, index) => (
                        <li key={index}>
                          <button
                            type="button"
                            className={`project-dialog__thumb${
                              index === shot ? ' is-active' : ''
                            }`}
                            onClick={() => setShot(index)}
                            aria-label={`Ver foto ${index + 1}`}
                            aria-current={index === shot ? 'true' : undefined}
                          >
                            <img src={asset(src)} alt="" draggable={false} />
                          </button>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      className="project-dialog__nav"
                      onClick={() => step(1)}
                      aria-label="Próxima foto"
                    >
                      <IconChevronRight size={18} />
                    </button>
                  </div>
                </div>

                <div className="project-dialog__body">
                  <div className="project-dialog__platforms">
                    <span className="project-dialog__platform">
                      <IconGlobe size={15} />
                      Projeto Web
                    </span>
                    {hasApp && (
                      <span className="project-dialog__platform">
                        <IconPhone size={15} />
                        Projeto App
                      </span>
                    )}
                  </div>

                  <h2 id="project-dialog-title" className="project-dialog__title">
                    {project.title}
                  </h2>
                  <p className="project-dialog__subtitle">{project.tagline}</p>
                  <p className="project-dialog__desc">
                    {project.description} {RESPONSIVE_NOTE}
                  </p>

                  <h3 className="project-dialog__section">
                    <IconGear size={17} />
                    Tecnologias Utilizadas
                  </h3>
                  <div className="project-dialog__chips">
                    {techRows.map((row, rowIndex) =>
                      row.length ? (
                        <ul key={rowIndex} className="project-dialog__chip-row">
                          {row.map(([name, icon]) => (
                            <li key={name} className="tech-chip">
                              {icon && (
                                <span className="tech-chip__icon" aria-hidden="true">
                                  <img
                                    src={asset(`icons/${icon}.svg`)}
                                    alt=""
                                    width={13}
                                    height={13}
                                  />
                                </span>
                              )}
                              {name}
                            </li>
                          ))}
                        </ul>
                      ) : null,
                    )}
                  </div>

                  <h3 className="project-dialog__section">
                    <IconStar size={17} />
                    Principais Funcionalidades
                  </h3>
                  <ul className="project-dialog__features">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>
                        <IconCheck size={16} />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* 3ª div: ano/categoria/dispositivos + botões de ação */}
            <div className="project-dialog__footer">
              <div className="project-dialog__meta">
                <div className="project-dialog__meta-item">
                  <IconCalendar size={19} />
                  <span>
                    <small>Ano</small>
                    {project.year}
                  </span>
                </div>
                <div className="project-dialog__meta-item">
                  <IconLayers size={19} />
                  <span>
                    <small>Categoria</small>
                    {project.category}
                  </span>
                </div>
                <div className="project-dialog__meta-item">
                  <IconDevices size={19} />
                  <span>
                    <small>Dispositivos</small>
                    {devicesLabel(project)}
                  </span>
                </div>
              </div>

              <div className="project-dialog__actions">
                {project.demo && (
                  <a
                    className="btn btn--primary"
                    href={project.demo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconExternal size={17} />
                    <span>Acessar projeto</span>
                  </a>
                )}
                {project.repos.map((repo) => (
                  <a
                    key={repo.href}
                    className="btn btn--ghost"
                    href={repo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconGitHub size={17} />
                    <span>
                      {project.repos.length > 1
                        ? repo.label
                        : 'Ver código no GitHub'}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </dialog>
  )
}
