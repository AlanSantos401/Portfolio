import { asset } from '../lib/asset'
import { IconArrowRight, IconDownload, IconRocket } from './Icons'
import { TechDock } from './TechDock'
import './Hero.css'

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">Olá, eu sou</p>
          <h1 className="hero__title">Alan dos Santos</h1>
          <p className="hero__role">
            Desenvolvedor <span className="hero__role-accent">Full-Stack</span>
          </p>
          <p className="hero__desc">
            Transformando ideias em soluções digitais com tecnologia, criatividade e paixão por
            código.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#projetos">
              <IconRocket size={18} />
              <span>Ver meus projetos</span>
              <IconArrowRight size={18} />
            </a>

            <a className="btn btn--ghost" href={asset('Alan_dos_Santos.pdf')} download>
              <IconDownload size={18} />
              <span>Baixar Currículo</span>
            </a>
          </div>

          <div className="hero__dock">
            <TechDock />
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__glow" aria-hidden="true" />
          <img
            className="hero__scene"
            src={asset('assets/dev.webp')}
            alt="Ilustração 3D de Alan dos Santos, de costas, trabalhando em um setup com dois monitores"
            width={1473}
            height={1068}
            draggable={false}
          />
        </div>
      </div>
    </section>
  )
}
