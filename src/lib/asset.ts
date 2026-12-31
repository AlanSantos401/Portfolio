/**
 * Resolve caminhos de arquivos estáticos respeitando o `base` do Vite
 * (em produção o site é servido em /Portfolio/).
 */
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
