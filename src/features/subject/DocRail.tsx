import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { BarChart3, ListTree } from 'lucide-react'
import { InkIcon, InkSticker } from '../../ui/InkIcon.tsx'
import { progressKey, progressOf } from '../../../shared/docs.ts'
import type { DocNode, Topic } from '../../../shared/types.ts'
import { useUi } from '../../lib/store.ts'
import { topicDocs } from '../../lib/subject.ts'
import { useSubjectContext } from '../../layouts/SubjectLayout.tsx'
import { FocusWidget } from '../../study/StudyTimer.tsx'
import { useNewNote } from '../../study/useNewNote.ts'
import { LineArt, unitArt } from '../../ui/LineArt.tsx'
import { ProgressBar, cx } from '../../ui/primitives.tsx'

/** Secciones (H2) del documento ya renderizado, y cuál se está leyendo. */
function useSections(docPath: string) {
  const [sections, setSections] = useState<{ id: string; title: string }[]>([])
  const [active, setActive] = useState<string>()

  useEffect(() => {
    // Se observa todo el contenido: el Markdown puede no estar montado todavía (se carga aparte).
    const root = document.getElementById('contenido')
    if (!root) return
    const read = () => {
      const next = [...root.querySelectorAll<HTMLHeadingElement>('.prose-read h2[id]')]
        .filter((h) => !h.closest('section[data-role="consigna"]'))
        .map((h) => ({ id: h.id, title: h.textContent ?? '' }))
      // Solo cambia el estado si cambiaron las secciones (el cronómetro también muta el DOM cada segundo).
      setSections((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next))
    }
    read()
    // El Markdown llega después del primer render: se vuelve a leer cuando cambia el contenido.
    const mo = new MutationObserver(read)
    mo.observe(root, { childList: true, subtree: true })
    return () => mo.disconnect()
  }, [docPath])

  useEffect(() => {
    if (!sections.length) return
    // La sección actual es la última cuyo título ya pasó el primer tercio de la pantalla (también tras un salto).
    const update = () => {
      let current = sections[0].id
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top < innerHeight * 0.3) current = s.id
      }
      setActive(current)
    }
    update()
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [sections])

  return { sections, active: active ?? sections[0]?.id }
}

/** Panel derecho del lector: avance del tema, índice de la página, acciones rápidas y cronómetro. */
export function DocRail({ doc, topic }: { doc: DocNode; topic?: Topic }) {
  const { subject, workspace } = useSubjectContext()
  const { sections, active } = useSections(doc.path)
  const newNote = useNewNote()
  const key = progressKey(subject.id, doc.path)
  const favorite = useUi((s) => s.favorites.includes(key))
  const toggleFavorite = useUi((s) => s.toggleFavorite)
  const stats = topic ? progressOf(subject.id, topicDocs(topic), workspace?.progress ?? {}) : null
  const art = topic && unitArt(subject.id, subject.topics.indexOf(topic))
  // Un solo punto relleno que se desliza por la línea de tiempo hasta la sección actual.
  const listRef = useRef<HTMLOListElement>(null)
  const [dot, setDot] = useState<{ top: number; left: number }>()
  useLayoutEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>('[aria-current] > span')
    setDot(el ? { top: el.offsetTop, left: el.offsetLeft } : undefined)
  }, [active, sections])

  return (
    <aside aria-label="Panel del documento" className="flex flex-col gap-5">
      {stats && (
        <section aria-labelledby="rail-progreso" className="widget widget-lift group relative p-4">
          {stats.ratio >= 1 && <InkSticker name="sello" corner="tr" className="text-done" />}
          {art && <LineArt key={art} src={art} className="mx-auto mb-3 max-h-28 w-auto object-contain" />}
          <div className="flex items-center justify-between">
            <h2 id="rail-progreso" className="flex items-center gap-2 text-sm font-semibold text-ink">
              <BarChart3 size={16} aria-hidden /> Progreso del tema
            </h2>
            <span className="text-sm tabular-nums text-ink-2">
              {stats.done}/{stats.total}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <ProgressBar ratio={stats.ratio} />
            <span className="w-10 shrink-0 text-right text-sm tabular-nums text-ink">{Math.round(stats.ratio * 100)}%</span>
          </div>
        </section>
      )}

      {sections.length > 1 && (
        <nav aria-labelledby="rail-indice" className="widget widget-lift group relative p-4">
          <InkSticker name="llama" corner="tr" />
          <h2 id="rail-indice" className="flex items-center gap-2 text-sm font-semibold text-ink">
            <ListTree size={16} aria-hidden /> En esta página
          </h2>
          <ol ref={listRef} className="relative mt-3 border-l-2 border-line pl-0">
            {sections.map((s) => {
              const here = s.id === active
              return (
                <li key={s.id} className="-ml-[7px]">
                  <a
                    href={`#${s.id}`}
                    aria-current={here ? 'location' : undefined}
                    className={cx('flex items-start gap-3 rounded-md py-1.5 pr-2 text-sm leading-snug', here ? 'font-semibold text-ink' : 'text-ink-2 hover:text-ink')}
                  >
                    <span aria-hidden className="mt-[0.3rem] size-3 shrink-0 rounded-full border-2 border-outline bg-surface" />
                    {s.title}
                  </a>
                </li>
              )
            })}
            {dot && (
              <span
                aria-hidden
                className="pointer-events-none absolute size-3 rounded-full bg-inverse ring-2 ring-surface transition-[top] duration-300 ease-[var(--ease-out)]"
                style={dot}
              />
            )}
          </ol>
        </nav>
      )}

      <div className="grid grid-cols-2 gap-4">
        <button type="button" onClick={() => newNote()} className="btn flex-col justify-center gap-1.5 px-2 py-4 text-center leading-tight">
          <InkIcon name="lapiz" size={24} /> Crear nota rápida
        </button>
        <button
          type="button"
          onClick={() => toggleFavorite(key)}
          aria-pressed={favorite}
          className={cx('btn flex-col justify-center gap-1.5 px-2 py-4 text-center leading-tight', favorite && 'btn-primary')}
        >
          <InkIcon name="marcador" size={24} />
          {favorite ? 'En favoritos' : 'Agregar a favoritos'}
        </button>
      </div>

      <FocusWidget />
      <LineArt name="paisaje" className="mx-auto max-h-36 w-full object-contain" />
    </aside>
  )
}
