import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { DOCK_SLOTS, TECH_STACK, type Tech } from '../data/tech'
import { asset } from '../lib/asset'
import './TechDock.css'

gsap.registerPlugin(useGSAP)

const SWAP_INTERVAL = 2300
/** Quantos slots recentes ficam bloqueados para evitar repetição/alternância. */
const RECENT_MEMORY = 2

type Slot = { tech: Tech; version: number }

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function createInitialSlots(): Slot[] {
  return TECH_STACK.slice(0, DOCK_SLOTS).map((tech) => ({ tech, version: 0 }))
}

/**
 * Sorteia o próximo slot evitando repetir os últimos escolhidos:
 * não troca o mesmo tile duas vezes seguidas (ex.: 2, 2) nem alterna em ciclo (ex.: 1, 2, 1, 2).
 */
function pickSlotIndex(count: number, recent: number[]): number {
  const blocked = new Set(recent.slice(-RECENT_MEMORY))
  let pool: number[] = []
  for (let i = 0; i < count; i++) {
    if (!blocked.has(i)) pool.push(i)
  }
  if (!pool.length) {
    const last = recent[recent.length - 1]
    pool = []
    for (let i = 0; i < count; i++) {
      if (i !== last) pool.push(i)
    }
  }
  if (!pool.length) return 0
  return pool[Math.floor(Math.random() * pool.length)]
}

export function TechDock() {
  const [slots, setSlots] = useState<Slot[]>(createInitialSlots)
  const slotsRef = useRef(slots)
  const bagRef = useRef<Tech[]>([])
  const recentSlotsRef = useRef<number[]>([])
  const tileRefs = useRef<Array<HTMLSpanElement | null>>([])
  const pendingSlotRef = useRef<number | null>(null)
  const busyRef = useRef(false)
  const rowRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    slotsRef.current = slots
  }, [slots])

  // Entrada inicial dos tiles com GSAP.
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const tiles = gsap.utils.toArray<HTMLElement>('.dock__tile', rowRef.current)
      gsap.fromTo(
        tiles,
        { opacity: 0, y: 10, scale: 0.82, filter: 'blur(4px)' },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.06,
          delay: 0.15,
          clearProps: 'transform,filter,opacity',
        },
      )
    },
    { scope: rowRef },
  )

  // Anima a entrada do novo tile assim que o React troca o ícone.
  useLayoutEffect(() => {
    const index = pendingSlotRef.current
    if (index === null) return
    pendingSlotRef.current = null

    const tile = tileRefs.current[index]
    if (!tile) return

    gsap.fromTo(
      tile,
      { opacity: 0, y: 7, scale: 0.8, filter: 'blur(5px)' },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.55,
        ease: 'back.out(1.7)',
        clearProps: 'transform,filter,opacity',
        onComplete: () => {
          busyRef.current = false
        },
      },
    )
  }, [slots])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const swapOne = () => {
      if (document.visibilityState === 'hidden' || busyRef.current) return

      const current = slotsRef.current
      if (!current.length) return

      const visible = new Set(current.map((slot) => slot.tech.id))
      let bag = bagRef.current

      if (!bag.length) {
        bag = shuffle(TECH_STACK.filter((tech) => !visible.has(tech.id)))
        bagRef.current = bag
      }

      let nextIndex = bag.findIndex((tech) => !visible.has(tech.id))
      if (nextIndex === -1) {
        bag = shuffle(TECH_STACK.filter((tech) => !visible.has(tech.id)))
        bagRef.current = bag
        nextIndex = 0
      }

      const nextTech = bag.splice(nextIndex, 1)[0]
      if (!nextTech) return

      const slotIndex = pickSlotIndex(current.length, recentSlotsRef.current)
      recentSlotsRef.current = [...recentSlotsRef.current, slotIndex].slice(-RECENT_MEMORY)

      const commit = () => {
        pendingSlotRef.current = slotIndex
        setSlots((previous) =>
          previous.map((slot, index) =>
            index === slotIndex ? { tech: nextTech, version: slot.version + 1 } : slot,
          ),
        )
      }

      busyRef.current = true
      const tile = tileRefs.current[slotIndex]
      if (!tile) {
        commit()
        return
      }

      // Saída do tile atual; ao terminar, troca o ícone e anima a entrada do novo.
      gsap.to(tile, {
        opacity: 0,
        y: -5,
        scale: 0.82,
        filter: 'blur(4px)',
        duration: 0.2,
        ease: 'power2.in',
        overwrite: 'auto',
        onComplete: commit,
      })
    }

    const timer = window.setInterval(swapOne, SWAP_INTERVAL)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="dock">
      <ul className="dock__row" aria-hidden="true" ref={rowRef}>
        {slots.map((slot, index) => (
          <li key={index} className="dock__slot">
            <span
              ref={(element) => {
                tileRefs.current[index] = element
              }}
              className="dock__tile"
              title={slot.tech.name}
              style={{ '--tint': slot.tech.tint } as CSSProperties}
            >
              <img
                src={asset(`icons/${slot.tech.id}.svg`)}
                alt=""
                width={30}
                height={30}
                draggable={false}
              />
            </span>
          </li>
        ))}
      </ul>

      <p className="sr-only">
        Tecnologias e ferramentas: {TECH_STACK.map((tech) => tech.name).join(', ')}.
      </p>
    </div>
  )
}
