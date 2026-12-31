import './Backdrop.css'

/**
 * Fundo único e gigante que acompanha o scroll do início ao contato.
 * Os elementos decorativos são distribuídos ao longo de todo o percurso
 * (como cinco telas fundidas em um só canvas), sem quebras entre seções.
 */
const MONOGRAM_COUNT = 5
const DOT_MATRIX_COUNT = 5
const MONOGRAM_VARIANTS = ['a', 'b', 'c', 'd', 'e'] as const
const DOT_VARIANTS = ['a', 'b', 'c', 'd', 'e'] as const

export function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop__grid" />
      <div className="backdrop__glow" />
      <div className="backdrop__band backdrop__band--a" />
      <div className="backdrop__band backdrop__band--b" />
      {MONOGRAM_VARIANTS.slice(0, MONOGRAM_COUNT).map((variant) => (
        <div
          key={variant}
          className={`backdrop__monogram backdrop__monogram--${variant}`}
        >
          AS
        </div>
      ))}
      {DOT_VARIANTS.slice(0, DOT_MATRIX_COUNT).map((variant) => (
        <div key={variant} className={`backdrop__dots backdrop__dots--${variant}`} />
      ))}
      <div className="backdrop__vignette" />
      <div className="backdrop__noise" />
    </div>
  )
}
