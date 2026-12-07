import { useState } from 'react'
import { cx } from './primitives.tsx'

/** Dibujos de línea que decoran la interfaz. Los aporta Roman en public/ilustraciones/ (PNG de tinta negra sobre transparente). */
export type LineArtName = 'sidebar' | 'lectura' | 'paisaje'

/** Dibujos por unidad. shortcut: solo Matemática Financiera los tiene; si otra materia los suma, pasar la carpeta a materia.json. */
const UNIT_ART: Record<string, string> = { 'Matematica Financiera': '/ilustraciones/unidades' }
export const unitArt = (subjectId: string, index: number) =>
  UNIT_ART[subjectId] && index >= 0 ? `${UNIT_ART[subjectId]}/unidad-${String(index + 1).padStart(2, '0')}.png` : undefined

/** Ilustración decorativa: si el archivo todavía no existe, no ocupa lugar. En oscuro se invierte (.line-art). */
export function LineArt({ name, src, className }: { name?: LineArtName; src?: string; className?: string }) {
  const url = src ?? `/ilustraciones/${name}.png`
  const [missing, setMissing] = useState<string>()
  if (missing === url) return null
  return <img src={url} alt="" aria-hidden decoding="async" onError={() => setMissing(url)} className={cx('line-art', className)} />
}
