import { useMemo, useState } from 'react'
import { m, useReducedMotion } from 'motion/react'
import { flattenDocs, progressOf } from '../../../shared/docs.ts'
import type { Subject, Workspace } from '../../../shared/types.ts'
import { fileUrl, useSubjects, useWorkspace } from '../../lib/api.ts'
import { useUi } from '../../lib/store.ts'
import { docRoute, firstDoc, locateDoc, subjectRoute } from '../../lib/subject.ts'
import { DelayedSkeleton, ErrorState, ProgressBar, relativeTime } from '../../ui/primitives.tsx'
import { Backdrop } from '../../game/Backdrop.tsx'
import { InkIcon, InkSticker, subjectIcon } from '../../ui/InkIcon.tsx'
import { HINT_KEYS, MenuHints } from '../../game/MenuHints.tsx'
import { TitleMenu, type MenuItem } from '../../game/TitleMenu.tsx'
import { MenuStage } from '../../game/MenuStage.tsx'
import { useGameNavigate } from '../../game/transition.tsx'

/** Ilustración propia del Inicio (la aporta Roman en public/; si falta, no se muestra su widget). */
const HOME_FONDO = '/fondo-inicio.webp'

function greeting(hour: number) {
  if (hour < 6) return 'Buenas noches'
  if (hour < 13) return 'Buen día'
  if (hour < 20) return 'Buenas tardes'
  return 'Buenas noches'
}

/**
 * Inicio como grilla de widgets: nombre y fecha, la ilustración y el menú con la partida guardada.
 * Continuar retoma el último documento de cualquier materia; Materias abre el selector, donde la
 * ilustración pasa a la de cada materia.
 */
export function Home() {
  const subjects = useSubjects()
  const workspace = useWorkspace()
  const go = useGameNavigate()
  const reduce = useReducedMotion()
  const setSettings = useUi((s) => s.setSettings)
  const now = useMemo(() => new Date(), [])
  const today = now.toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' })
  const [level, setLevel] = useState<'raiz' | 'materias'>('raiz')
  const [rootActive, setRootActive] = useState<string>()
  const [subjectActive, setSubjectActive] = useState<string>()

  const list = subjects.data ?? []
  const ws = workspace.data
  const progress = ws?.progress ?? {}

  // La "partida guardada": la materia visitada más recientemente que tenga un documento abierto válido.
  const save = useMemo(() => {
    const byVisit = [...list].sort((a, b) => (ws?.lastVisit[b.id] ?? 0) - (ws?.lastVisit[a.id] ?? 0))
    for (const s of byVisit) {
      const path = ws?.lastDoc?.[s.id]
      const doc = path && locateDoc(s, path)?.doc
      if (doc) return { subject: s, doc, resume: true }
    }
    const s = list[0]
    const doc = s && firstDoc(flattenDocs(s))
    return doc ? { subject: s, doc, resume: false } : null
  }, [list, ws])

  const rootItems: MenuItem[] = [
    ...(save
      ? [{
          id: 'continuar',
          label: save.resume ? 'Continuar' : 'Empezar',
          ariaLabel: `${save.resume ? 'Continuar' : 'Empezar'}: ${save.doc.label}, ${save.subject.meta.nombre}`,
          to: docRoute(save.subject.id, save.doc.path),
        }]
      : []),
    ...(list.length > 0 ? [{ id: 'materias', label: 'Materias', onSelect: () => setLevel('materias') }] : []),
    { id: 'apuntes', label: 'Mis apuntes', onSelect: () => void go('/apuntes') },
    { id: 'configuracion', label: 'Configuración', onSelect: () => setSettings(true) },
  ]

  const subjectItems: MenuItem[] = [
    ...list.map((s) => ({
      id: s.id,
      label: (
        <>
          <InkIcon name={subjectIcon(s.meta.nombre)} size={20} className="mr-3 inline-block align-[-3px]" />
          {s.meta.nombre}
        </>
      ),
      ariaLabel: s.meta.nombre,
      to: subjectRoute(s.id),
      trailing: progressOf(s.id, flattenDocs(s), progress).ratio >= 1 ? <InkIcon name="sello" size={20} label="Completada" className="shrink-0 text-done" /> : undefined,
    })),
    { id: 'volver', label: 'Volver', onSelect: () => back(), gapBefore: true },
  ]

  const back = () => {
    setLevel('raiz')
    setRootActive('materias')
  }

  const highlighted = level === 'materias' ? list.find((s) => s.id === (subjectActive ?? list[0]?.id)) : undefined
  const fondo = highlighted?.meta.fondo ? fileUrl(highlighted.id, highlighted.meta.fondo) : HOME_FONDO

  return (
    <main id="contenido" className="relative flex w-full flex-1 flex-col px-3 pb-6 sm:px-6 lg:px-10">
      <div className="scene-exit grid flex-1 gap-5 pt-2 md:grid-cols-[minmax(0,1fr)_minmax(20rem,28rem)]">
        <div className="flex min-w-0 flex-col gap-5">
          <m.section
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="widget group relative flex flex-wrap items-end justify-between gap-6 p-6 sm:p-8"
          >
            <InkSticker name="idea" corner="tr" />
            <InkSticker name="llama" corner="bl" />
            <h1 className="text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.92] tracking-tight text-ink">
              System <span className="text-ink-2">OS</span>
            </h1>
            <div className="flex items-center gap-3">
              <span aria-hidden className="digits widget-inverse rounded-[var(--radius-md)] px-3 py-2 text-4xl">
                {String(now.getDate()).padStart(2, '0')}
              </span>
              <p className="text-base leading-snug text-ink-2">
                {greeting(now.getHours())}.
                <br />
                <span className="inline-block first-letter:uppercase">{today}</span>.
              </p>
            </div>
          </m.section>
          <Backdrop src={fondo} />
        </div>

        <section aria-label="Menú" className="widget group relative flex min-w-0 flex-col justify-end p-5 sm:p-6">
          <InkSticker name="marcador" corner="bl" />
          {subjects.isPending && <DelayedSkeleton lines={3} />}
          {subjects.isError && <ErrorState title="No se pudieron cargar las materias" message={subjects.error.message} onRetry={() => subjects.refetch()} />}
          {subjects.data && (
            <MenuStage stageKey={level}>
              <div className="mb-6 min-h-28 pr-3" aria-live="polite">
                {level === 'raiz' && save && <SaveSlot key="save" subject={save.subject} docLabel={save.doc.label} resume={save.resume} progress={progress} lastVisit={ws?.lastVisit[save.subject.id]} />}
                {highlighted && <SubjectSlot key={highlighted.id} subject={highlighted} progress={progress} lastVisit={ws?.lastVisit[highlighted.id]} />}
              </div>
              {level === 'raiz' ? (
                <TitleMenu key="raiz" label="Menú principal" items={rootItems} activeId={rootActive} onActiveChange={setRootActive} />
              ) : (
                <TitleMenu key="materias" label="Materias" items={subjectItems} activeId={subjectActive} onActiveChange={(id) => id !== 'volver' && setSubjectActive(id)} onBack={back} />
              )}
              {list.length === 0 && (
                <p className="mt-4 pr-3 text-right text-sm leading-relaxed text-ink-3">
                  Todavía no hay materias. Creá un <code className="font-mono text-xs text-ink-2">materia.json</code> en la carpeta de una materia (ver README).
                </p>
              )}
            </MenuStage>
          )}
        </section>
      </div>

      <MenuHints
        hints={[
          { keys: HINT_KEYS.move, label: 'Elegir' },
          { keys: HINT_KEYS.enter, label: 'Entrar' },
          ...(level === 'materias' ? [{ keys: [<span key="e">Esc</span>], label: 'Volver' }] : []),
          { keys: [<span key="c">Ctrl</span>, <span key="k">K</span>], label: 'Buscar' },
        ]}
      />
      <span className="sr-only">Usá las flechas para moverte por el menú y Enter para entrar.</span>
    </main>
  )
}

interface SlotProps {
  subject: Subject
  progress: Workspace['progress']
  lastVisit?: number
}

/** Partida guardada: qué se retoma, de qué materia y cuánto falta. */
function SaveSlot({ subject, docLabel, resume, progress, lastVisit }: SlotProps & { docLabel: string; resume: boolean }) {
  const stats = progressOf(subject.id, flattenDocs(subject), progress)
  const opened = relativeTime(lastVisit)
  return (
    <div className="fade-enter ml-auto max-w-80 text-right">
      <p className="truncate text-lg text-ink">{docLabel}</p>
      <p className="flex items-center justify-end gap-2 truncate text-sm text-ink-2">
        <InkIcon name={subjectIcon(subject.meta.nombre)} size={16} />
        {subject.meta.nombre}
      </p>
      <div className="mt-3 ml-auto w-40">
        <ProgressBar ratio={stats.ratio} />
      </div>
      <p className="mt-2 text-sm text-ink-3">
        {stats.done} de {stats.total} completados
        {resume && opened ? ` · ${opened}` : resume ? '' : ' · sin empezar'}
      </p>
    </div>
  )
}

/** En el selector de materias: el avance de la materia marcada. */
function SubjectSlot({ subject, progress, lastVisit }: SlotProps) {
  const stats = progressOf(subject.id, flattenDocs(subject), progress)
  const opened = relativeTime(lastVisit)
  return (
    <div className="fade-enter ml-auto max-w-80 text-right">
      <InkIcon name={subjectIcon(subject.meta.nombre)} size={40} className="ink-float mb-3 ml-auto block text-ink" />
      {subject.meta.descripcion && <p className="text-sm leading-relaxed text-ink-2">{subject.meta.descripcion}</p>}
      <div className="mt-3 ml-auto w-40">
        <ProgressBar ratio={stats.ratio} />
      </div>
      <p className="mt-2 text-sm text-ink-3">
        {stats.done} de {stats.total} completados{opened ? ` · abierta ${opened}` : ''}
      </p>
    </div>
  )
}
