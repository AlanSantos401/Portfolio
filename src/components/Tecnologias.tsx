import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from 'react'
import { TECH_CATEGORIES, type TechCatalogItem } from '../data/tech'
import { asset } from '../lib/asset'
import { IconArrowRight, IconClose } from './Icons'
import './Tecnologias.css'

gsap.registerPlugin(useGSAP)

/** Categoria exibida no card principal (sempre Front-end). */
const MAIN_CATEGORY_ID = 'frontend'

/** Quantidade de skills visíveis no card principal (grade 2 × 3). */
const MAIN_SKILL_COUNT = 6

/** Máximo de mini ícones exibidos no rodapé do card principal. */
const MAIN_MINI_COUNT = 11

/** Máximo de ícones de prévia nos cards laterais. */
const SIDE_PREVIEW_COUNT = 4

/** Embaralha uma lista (Fisher–Yates) sem alterar a original. */
function shuffle<T>(items: readonly T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/**
 * Faixa superior com todas as skills das quatro categorias (Front-end, Back-end,
 * Mobile e IA), sem repetir nenhuma e em ordem aleatória a cada carregamento.
 */
const STRIP_ITEMS: TechCatalogItem[] = shuffle(
  Array.from(
    new Map(
      TECH_CATEGORIES.flatMap((category) => category.items).map((item) => [item.id, item]),
    ).values(),
  ),
)

/** Cópias da lista no trilho do carrossel: o laço fecha sem emenda. */
const MARQUEE_COPIES = 3

/** Velocidade base do carrossel em px/s (moderada, da esquerda para a direita). */
const MARQUEE_SPEED = 40

/** Fator de velocidade quando o ponteiro está sobre a faixa. */
const MARQUEE_HOVER_SLOW = 0.22

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

type CategoryCopy = {
  /** Código exibido na barra superior do modal (`SKILLS: // FRONT`). */
  code: string
  /** Hash curto da aba no modal (`#front`). */
  hash: string
  /** Etiquetas de tópicos exibidas no card principal. */
  tags: string[]
}

const CATEGORY_COPY: Record<string, CategoryCopy> = {
  frontend: {
    code: 'FRONT',
    hash: 'front',
    tags: ['UI', 'Responsivo', 'Performance', 'Design System'],
  },
  backend: {
    code: 'BACK',
    hash: 'back',
    tags: ['APIs', 'Bancos de dados', 'Autenticação', 'Deploy'],
  },
  mobile: {
    code: 'MOBILE',
    hash: 'mobile',
    tags: ['iOS', 'Android', 'Cross-platform'],
  },
  ia: {
    code: 'IA',
    hash: 'ia',
    tags: ['Automação', 'Agentes', 'APIs', 'Prompt'],
  },
}

const FALLBACK_COPY: CategoryCopy = { code: 'SKILLS', hash: 'skills', tags: [] }

function copyFor(id: string): CategoryCopy {
  return CATEGORY_COPY[id] ?? FALLBACK_COPY
}

function SkillCard({
  item,
  variant = 'main',
}: {
  item: TechCatalogItem
  variant?: 'main' | 'dialog'
}) {
  return (
    <li
      className={`skill-card${variant === 'dialog' ? ' skill-card--dialog' : ''}`}
      style={{ '--tint': item.tint } as CSSProperties}
    >
      <span className="tech-icon" aria-hidden="true">
        <img
          src={asset(`icons/${item.icon}.svg`)}
          alt=""
          width={22}
          height={22}
          draggable={false}
        />
      </span>
      <span className="skill-card__body">
        <span className="skill-card__name">{item.name}</span>
        <span className="skill-card__note">{item.note}</span>
      </span>
    </li>
  )
}

/**
 * Faixa superior de logos em carrossel infinito (GSAP), da esquerda para a direita.
 * - exibe todas as skills das categorias, sem repetição, em ordem aleatória;
 * - desacelera quando o ponteiro está sobre a faixa;
 * - cursor `grab`/`grabbing` com arraste manual;
 * - com `prefers-reduced-motion`, vira uma faixa estática rolável, sem clones.
 */
function TechMarquee() {
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [reduced, setReduced] = useState(() => prefersReducedMotion())

  // Acompanha mudanças na preferência de movimento reduzido.
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  useGSAP(
    () => {
      const root = rootRef.current
      const track = trackRef.current
      if (!root || !track || reduced) return

      let groupWidth = track.scrollWidth / MARQUEE_COPIES || 1
      let x = -groupWidth
      let dragging = false
      let lastX = 0
      let activePointer: number | null = null
      let hovered = false
      const state = { slow: 1 }

      // Mantém x no intervalo [-groupWidth, 0): como o trilho repete o grupo,
      // saltar de 0 para -groupWidth é invisível.
      const wrap = (value: number) => (((value % groupWidth) + groupWidth) % groupWidth) - groupWidth
      const apply = () => gsap.set(track, { x })
      apply()

      // Integra deslocamento por tempo real: a velocidade pode mudar sem trancos.
      const tick = (_time: number, deltaTime: number) => {
        if (dragging) return
        x = wrap(x + (MARQUEE_SPEED * state.slow * deltaTime) / 1000)
        apply()
      }
      gsap.ticker.add(tick)

      const slowTo = (value: number, duration: number) => {
        gsap.to(state, { slow: value, duration, ease: 'power2.out', overwrite: true })
      }

      const onPointerEnter = () => {
        hovered = true
        slowTo(MARQUEE_HOVER_SLOW, 0.45)
      }
      const onPointerLeave = () => {
        hovered = false
        if (!dragging) slowTo(1, 0.6)
      }

      const onPointerDown = (event: PointerEvent) => {
        if (event.button !== 0) return
        dragging = true
        lastX = event.clientX
        activePointer = event.pointerId
        root.classList.add('is-dragging')
        root.setPointerCapture?.(event.pointerId)
      }
      const onPointerMove = (event: PointerEvent) => {
        if (!dragging) return
        x = wrap(x + (event.clientX - lastX))
        lastX = event.clientX
        apply()
      }
      const endDrag = (event: PointerEvent) => {
        if (!dragging || event.pointerId !== activePointer) return
        dragging = false
        activePointer = null
        root.classList.remove('is-dragging')
        if (root.hasPointerCapture?.(event.pointerId)) root.releasePointerCapture(event.pointerId)
        slowTo(hovered ? MARQUEE_HOVER_SLOW : 1, 0.45)
      }

      root.addEventListener('pointerenter', onPointerEnter)
      root.addEventListener('pointerleave', onPointerLeave)
      root.addEventListener('pointerdown', onPointerDown)
      root.addEventListener('pointermove', onPointerMove)
      root.addEventListener('pointerup', endDrag)
      root.addEventListener('pointercancel', endDrag)

      // Recalcula o tamanho do grupo quando as células mudam de largura.
      const observer = new ResizeObserver(() => {
        const next = track.scrollWidth / MARQUEE_COPIES
        if (!next || Math.abs(next - groupWidth) < 0.5) return
        const progress = (-x / groupWidth) % 1
        groupWidth = next
        x = -groupWidth * progress
        apply()
      })
      observer.observe(track)

      return () => {
        gsap.ticker.remove(tick)
        observer.disconnect()
        gsap.killTweensOf(state)
        root.removeEventListener('pointerenter', onPointerEnter)
        root.removeEventListener('pointerleave', onPointerLeave)
        root.removeEventListener('pointerdown', onPointerDown)
        root.removeEventListener('pointermove', onPointerMove)
        root.removeEventListener('pointerup', endDrag)
        root.removeEventListener('pointercancel', endDrag)
        root.classList.remove('is-dragging')
        if (activePointer !== null && root.hasPointerCapture?.(activePointer)) {
          root.releasePointerCapture(activePointer)
        }
      }
    },
    { scope: rootRef, dependencies: [reduced], revertOnUpdate: true },
  )

  return (
    <div
      ref={rootRef}
      className={`techs-strip fade-in${reduced ? ' techs-strip--static' : ''}`}
      style={{ animationDelay: '200ms' }}
      aria-hidden="true"
    >
      <div className="techs-strip__viewport">
        <div ref={trackRef} className="techs-track">
          {Array.from({ length: MARQUEE_COPIES }, (_, copy) =>
            STRIP_ITEMS.map((item) => (
              <span
                key={`${copy}-${item.id}`}
                className="techs-strip__cell"
                data-clone={copy > 0 ? 'true' : undefined}
              >
                <img
                  src={asset(`icons/${item.icon}.svg`)}
                  alt=""
                  width={26}
                  height={26}
                  draggable={false}
                />
                <span className="techs-strip__name">{item.name}</span>
              </span>
            )),
          )}
        </div>
      </div>
    </div>
  )
}

export function Tecnologias() {
  const main = TECH_CATEGORIES.find((category) => category.id === MAIN_CATEGORY_ID) ?? TECH_CATEGORIES[0]
  const sides = TECH_CATEGORIES.filter((category) => category.id !== main.id)

  // `openId` é a categoria aberta no modal (null = modal fechado).
  const [openId, setOpenId] = useState<string | null>(null)
  const isOpen = openId !== null

  const activeCategory = TECH_CATEGORIES.find((category) => category.id === openId) ?? main
  const activeCopy = copyFor(activeCategory.id)

  const dialogRef = useRef<HTMLDialogElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const openDialog = (id: string, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    setOpenId(id)
  }

  const closeDialog = () => setOpenId(null)

  // Abre/fecha o <dialog> nativo e devolve o foco ao botão que o abriu.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen) {
      // Top layer: cobre o header, deixa o fundo inerte e usa o mesmo dim/blur do modal Sobre mim.
      if (!dialog.open) dialog.showModal()
      scrollRef.current?.scrollTo({ top: 0 })
      dialog.querySelector<HTMLElement>('.skills-dialog__close')?.focus()
    } else if (dialog.open) {
      dialog.close()
      const trigger = triggerRef.current
      triggerRef.current = null
      trigger?.focus()
    }
  }, [isOpen])

  // Trava a rolagem da página enquanto o modal está aberto (mesma classe do ProjectDialog).
  useEffect(() => {
    if (!isOpen) return
    document.body.classList.add('dialog-aberto')
    return () => document.body.classList.remove('dialog-aberto')
  }, [isOpen])

  // Ao trocar de aba, o conteúdo do modal volta ao topo.
  useEffect(() => {
    if (!isOpen) return
    scrollRef.current?.scrollTo({ top: 0 })
  }, [isOpen, openId])

  // Esc fecha e Tab fica preso dentro do painel.
  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpenId(null)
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
  }, [isOpen])

  const selectTab = (id: string) => {
    setOpenId(id)
    tabRefs.current[id]?.focus()
  }

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = TECH_CATEGORIES.length
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % total
    else if (event.key === 'ArrowLeft') next = (index - 1 + total) % total
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = total - 1
    else return
    event.preventDefault()
    selectTab(TECH_CATEGORIES[next].id)
  }

  const mainCopy = copyFor(main.id)

  return (
    <section id="tecnologias" className="page techs-page">
      <div className="page__inner techs-inner">
        <header className="techs-head">
          <p className="eyebrow fade-in">Tecnologias</p>
          <h2 className="page-title fade-in" style={{ animationDelay: '70ms' }}>
            Ferramentas que uso <span>para construir soluções</span>
          </h2>
          <p className="page-lead fade-in" style={{ animationDelay: '140ms' }}>
            Do front-end ao back-end, passando por mobile e IA.
          </p>
        </header>

        {/* Faixa superior com logos em carrossel */}
        <TechMarquee />

        <div className="techs-dashboard">
          {/* Card principal: Front-end */}
          <article
            className="techs-main fade-in"
            style={{ animationDelay: '240ms' }}
            aria-labelledby="techs-main-title"
          >
            <header className="techs-main__head">
              <div className="techs-meta">
                <span className="techs-eyebrow">{main.title}</span>
                <span className="techs-count">{main.items.length} skills</span>
              </div>

              <h3 id="techs-main-title" className="techs-title">
                {main.title}
              </h3>
              <p className="techs-blurb">{main.blurb}</p>

              <ul className="techs-tags" aria-label="Tópicos de Front-end">
                {mainCopy.tags.map((tag) => (
                  <li key={tag} className="techs-tag">
                    {tag}
                  </li>
                ))}
              </ul>
            </header>

            <ul className="techs-skills">
              {main.items.slice(0, MAIN_SKILL_COUNT).map((item) => (
                <SkillCard key={item.id} item={item} />
              ))}
            </ul>

            <footer className="techs-main__foot">
              <ul className="techs-mini" aria-label={`Tecnologias de ${main.title}`}>
                {main.items.slice(0, MAIN_MINI_COUNT).map((item) => (
                  <li
                    key={item.id}
                    className="techs-mini__item"
                    title={item.name}
                    style={{ '--tint': item.tint } as CSSProperties}
                  >
                    <img
                      src={asset(`icons/${item.icon}.svg`)}
                      alt={item.name}
                      width={16}
                      height={16}
                      draggable={false}
                    />
                  </li>
                ))}
                {main.items.length > MAIN_MINI_COUNT && (
                  <li
                    className="techs-preview__more"
                    title={`Mais ${main.items.length - MAIN_MINI_COUNT} skills`}
                    aria-label={`Mais ${main.items.length - MAIN_MINI_COUNT} skills`}
                  >
                    +{main.items.length - MAIN_MINI_COUNT}
                  </li>
                )}
              </ul>

              <button
                type="button"
                className="techs-open"
                onClick={(event) => openDialog(main.id, event.currentTarget)}
                aria-haspopup="dialog"
                aria-label={`Abrir todas as tecnologias de ${main.title}`}
              >
                <span>Abrir</span>
                <span className="techs-arrow" aria-hidden="true">
                  <IconArrowRight size={16} />
                </span>
              </button>
            </footer>
          </article>

          {/* Cards laterais: Back-end, Mobile e IA */}
          <div className="techs-side">
            {sides.map((category, index) => {
              const preview = category.items.slice(0, SIDE_PREVIEW_COUNT)
              const extra = category.items.length - preview.length

              return (
                <button
                  key={category.id}
                  type="button"
                  className="techs-side-card fade-in"
                  style={{ animationDelay: `${300 + index * 60}ms` }}
                  onClick={(event) => openDialog(category.id, event.currentTarget)}
                  aria-haspopup="dialog"
                  aria-label={`Abrir todas as tecnologias de ${category.title}`}
                >
                  <span className="techs-meta">
                    <span className="techs-eyebrow">{category.title}</span>
                    <span className="techs-count">{category.items.length} skills</span>
                  </span>

                  <span className="techs-side-card__title">{category.title}</span>
                  <span className="techs-side-card__blurb">{category.blurb}</span>

                  <span className="techs-side-card__foot">
                    <span className="techs-preview" aria-hidden="true">
                      {preview.map((item) => (
                        <span
                          key={item.id}
                          className="tech-icon tech-icon--side"
                          style={{ '--tint': item.tint } as CSSProperties}
                        >
                          <img
                            src={asset(`icons/${item.icon}.svg`)}
                            alt=""
                            width={18}
                            height={18}
                            draggable={false}
                          />
                        </span>
                      ))}
                      {extra > 0 && <span className="techs-preview__more">+{extra}</span>}
                    </span>

                    <span className="techs-arrow techs-arrow--side" aria-hidden="true">
                      <IconArrowRight size={15} />
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Modal com todas as skills da categoria */}
      <dialog
        ref={dialogRef}
        className="skills-dialog"
        aria-labelledby="skills-dialog-title"
        aria-modal="true"
        onCancel={(event) => {
          event.preventDefault()
          closeDialog()
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog()
        }}
      >
        {openId && (
          <>
            <div className="skills-dialog__backdrop" aria-hidden="true" onClick={closeDialog} />

            <div className="skills-dialog__panel">
              <div className="skills-dialog__top">
                <span className="skills-dialog__label">
                  Skills: <span className="skills-dialog__slash">//</span> {activeCopy.code}
                </span>

                <button
                  type="button"
                  className="skills-dialog__close"
                  onClick={closeDialog}
                  aria-label="Fechar detalhes das tecnologias"
                >
                  <IconClose size={18} />
                </button>
              </div>

              <div
                className="skills-dialog__tabs"
                role="tablist"
                aria-label="Categorias de tecnologias"
              >
                {TECH_CATEGORIES.map((category, index) => {
                  const selected = category.id === openId
                  const copy = copyFor(category.id)
                  return (
                    <button
                      key={category.id}
                      ref={(node) => {
                        tabRefs.current[category.id] = node
                      }}
                      type="button"
                      role="tab"
                      id={`skills-tab-${category.id}`}
                      className={`skills-dialog__tab${selected ? ' is-active' : ''}`}
                      aria-selected={selected}
                      aria-controls="skills-dialog-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setOpenId(category.id)}
                      onKeyDown={(event) => onTabKeyDown(event, index)}
                    >
                      <span className="skills-dialog__tab-hash" aria-hidden="true">
                        #{copy.hash}
                      </span>
                      <span className="sr-only">{category.title}</span>
                    </button>
                  )
                })}
              </div>

              <div className="skills-dialog__scroll" ref={scrollRef}>
                <div
                  key={activeCategory.id}
                  id="skills-dialog-panel"
                  className="skills-dialog__panel-body"
                  role="tabpanel"
                  aria-labelledby={`skills-tab-${activeCategory.id}`}
                  tabIndex={0}
                >
                  <div className="skills-dialog__heading">
                    <div>
                      <h2 id="skills-dialog-title" className="skills-dialog__title">
                        {activeCategory.title}
                      </h2>
                      <p className="skills-dialog__desc">{activeCategory.blurb}</p>
                    </div>
                    <span className="skills-dialog__total">
                      {activeCategory.items.length} skills
                    </span>
                  </div>

                  <ul className="skills-dialog__grid">
                    {activeCategory.items.map((item) => (
                      <SkillCard key={item.id} item={item} variant="dialog" />
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}
