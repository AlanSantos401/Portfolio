import { useEffect } from 'react'
import { About } from './components/About'
import { Backdrop } from './components/Backdrop'
import { Contato } from './components/Contato'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projetos } from './components/Projetos'
import { Tecnologias } from './components/Tecnologias'

const SECTION_IDS = ['inicio', 'projetos', 'tecnologias', 'sobre', 'contato'] as const

/** Aceita links antigos (`#/projetos`) e âncoras novas (`#projetos`) no carregamento. */
function resolveHashId(): string | null {
  const raw = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '')
  return (SECTION_IDS as readonly string[]).includes(raw) ? raw : null
}

export default function App() {
  useEffect(() => {
    const id = resolveHashId()
    if (!id) return
    const target = document.getElementById(id)
    if (!target) return
    // Espera o primeiro layout para rolar até a seção certa ao abrir com hash.
    const frame = requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' })
      if (window.location.hash.startsWith('#/')) {
        window.history.replaceState(null, '', `#${id}`)
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <>
      <Header />
      <main className="site-main">
        {/* Fundo único e contínuo para todas as seções (Início → Contato). */}
        <Backdrop />
        <Hero />
        <Projetos />
        <Tecnologias />
        <About />
        <Contato />
      </main>
    </>
  )
}
