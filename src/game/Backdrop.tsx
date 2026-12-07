import { useEffect, useState } from 'react'
import { useUi } from '../lib/store.ts'
import { cx } from '../ui/primitives.tsx'

/**
 * Ilustración de la pantalla de título, dentro de su propio widget y en blanco y negro.
 * Cambia de imagen con un fundido y entra con un acercamiento lento. Sin imagen (o con los efectos apagados)
 * no dibuja nada: quien la usa no muestra el widget.
 */
export function Backdrop({ src, alt = '' }: { src?: string; alt?: string }) {
  const effects = useUi((s) => s.effects)
  const still = effects !== 'completo'
  if (effects === 'apagado') src = undefined
  // Se conservan la imagen actual y la anterior para el fundido entre ambas.
  const [layers, setLayers] = useState<{ src: string; key: number }[]>([])

  useEffect(() => {
    if (!src) return setLayers([])
    let alive = true
    const img = new Image()
    img.src = src
    const show = () => alive && setLayers((prev) => (prev.at(-1)?.src === src ? prev : [...prev.slice(-1), { src, key: Date.now() }]))
    // Solo se muestra cuando ya decodificó: el fundido nunca revela una imagen a medio cargar.
    img.decode().then(show, () => alive && setLayers([]))
    return () => {
      alive = false
    }
  }, [src])

  if (layers.length === 0) return null
  return (
    <div
      aria-hidden
      className="scene-backdrop widget relative min-h-56 flex-1 overflow-hidden"
      // El widget viaja entero entre el Inicio y el menú de la materia.
      style={{ viewTransitionName: 'subject-backdrop' }}
    >
      {layers.map((l, i) => (
        <img
          key={l.key}
          src={l.src}
          alt={alt}
          decoding="async"
          className={cx('illustration absolute inset-0 size-full object-cover', i === layers.length - 1 && 'backdrop-in')}
          style={still ? { animationName: 'fade-in' } : undefined}
        />
      ))}
    </div>
  )
}
