import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { ArrowLeft, Home, NotebookPen, PanelLeftClose, PanelLeftOpen, Search } from 'lucide-react'
import { progressOf } from '../../shared/docs.ts'
import type { SubjectContext } from '../layouts/SubjectLayout.tsx'
import { useUi } from '../lib/store.ts'
import { menuRoute, monogram, notesRoute, subjectRoute, topicDocs } from '../lib/subject.ts'
import { useCurrentDoc } from '../features/subject/useDocNeighbors.ts'
import { IconButton, ProgressBar, ProgressRing, Tip, cx } from '../ui/primitives.tsx'
import { SidebarTree } from './SidebarTree.tsx'
import { GameLink } from '../game/transition.tsx'
import { LineArt } from '../ui/LineArt.tsx'

function SubjectBadge({ name, accent, size = 'md' }: { name: string; accent: string; size?: 'sm' | 'md' }) {
  return (
    <span
      aria-hidden
      className={cx('relative inline-flex shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-inverse font-bold text-on-inverse', size === 'md' ? 'size-9 text-base' : 'size-8 text-sm')}
    >
      {monogram(name)}
      {/* El acento propio de la materia queda como un punto: el resto es tinta. */}
      <span className="absolute -right-1 -top-1 size-2.5 rounded-full border-2 border-surface" style={{ background: accent }} />
    </span>
  )
}

/** Navegación completa (escritorio expandido y drawer móvil). */
export function SidebarPanel({ subject, docs, workspace, onCollapse, morph }: SubjectContext & { onCollapse?: () => void; morph?: boolean }) {
  const [filter, setFilter] = useState('')
  const { path } = useCurrentDoc()
  const { done, total, ratio } = progressOf(subject.id, docs, workspace?.progress ?? {})
  const notes = workspace?.notes.filter((n) => n.subject === subject.id).length ?? 0

  return (
    <nav aria-label={`Contenidos de ${subject.meta.nombre}`} className="flex h-full w-[var(--width-sidebar)] max-w-full flex-col">
      {/* La rama nace del borde superior izquierdo: va pegada al contorno, sin margen. */}
      <LineArt name="sidebar" className="side-in -mb-6 w-full shrink-0" />
      <div className="side-in space-y-4 px-3 pb-3 pt-0">
        <div className="flex items-center justify-between">
          <GameLink to="/" className="pressable tap inline-flex items-center gap-1.5 rounded-md px-1.5 py-1 text-xs text-ink-3 hover:text-ink">
            <ArrowLeft size={13} aria-hidden /> Inicio
          </GameLink>
          {onCollapse && (
            <IconButton label="Contraer navegación" tip="Contraer (Alt B)" onClick={onCollapse} className="size-8">
              <PanelLeftClose size={16} aria-hidden />
            </IconButton>
          )}
        </div>
        <GameLink to={subjectRoute(subject.id)} className="pressable flex items-center gap-3 rounded-md px-1.5 py-1.5 hover:bg-surface-2">
          <SubjectBadge name={subject.meta.nombre} accent={subject.meta.acento} />
          {/* En escritorio, el nombre comparte transición con el título del menú de la materia. */}
          <span className="min-w-0 text-sm font-semibold leading-snug text-ink" style={morph ? { viewTransitionName: 'subject-title' } : undefined}>
            {subject.meta.nombre}
          </span>
        </GameLink>
        <div className="px-1.5">
          <ProgressBar ratio={ratio} />
          <p className="mt-1.5 text-2xs tabular-nums text-ink-3">
            {done} de {total} completados
          </p>
        </div>
        <label className="flex h-10 items-center gap-2 rounded-md border-2 border-outline bg-bg px-2.5 text-ink-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus">
          <Search size={13} aria-hidden />
          <span className="sr-only">Filtrar contenidos</span>
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && filter && (e.stopPropagation(), setFilter(''))}
            placeholder="Filtrar contenidos"
            className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-3"
          />
        </label>
      </div>
      <div className="side-in scene-exit min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-4" style={{ animationDelay: '60ms' }}>
        <SidebarTree subject={subject} workspace={workspace} currentPath={path} filter={filter} />
      </div>
      <div className="side-in scene-exit p-2 pt-3" style={{ animationDelay: '120ms' }}>
        <NavLink
          to={notesRoute(subject.id)}
          className={({ isActive }) =>
            cx(
              'btn w-full justify-start gap-2.5 font-normal',
              isActive && 'btn-primary [&_svg]:text-on-inverse [&_span]:text-on-inverse',
            )
          }
        >
          <NotebookPen size={15} aria-hidden className="text-note" />
          <span className="flex-1">Apuntes de la materia</span>
          <span className="text-2xs tabular-nums text-ink-3">{notes}</span>
        </NavLink>
      </div>
    </nav>
  )
}

/** Riel contraído: íconos con tooltip; ningún destino queda inaccesible. */
function SidebarRail({ subject, docs, workspace, onExpand }: SubjectContext & { onExpand: () => void }) {
  const { path } = useCurrentDoc()
  const { done, total, ratio } = progressOf(subject.id, docs, workspace?.progress ?? {})
  const linkClass = 'pressable inline-flex size-10 items-center justify-center rounded-md text-ink-2 hover:bg-surface-2 hover:text-ink'
  return (
    <nav aria-label={`Contenidos de ${subject.meta.nombre}`} className="flex h-full w-[var(--width-rail)] flex-col items-center gap-1 py-3">
      <Tip label="Inicio" side="right">
        <GameLink to="/" className={linkClass} aria-label="Inicio">
          <Home size={17} aria-hidden />
        </GameLink>
      </Tip>
      <Tip label={subject.meta.nombre} side="right">
        <GameLink to={subjectRoute(subject.id)} className="pressable mt-1 rounded-lg" aria-label={subject.meta.nombre}>
          <SubjectBadge name={subject.meta.nombre} accent={subject.meta.acento} size="sm" />
        </GameLink>
      </Tip>
      <span className="h-3" aria-hidden />
      {/* Cada tema con su número (el mismo del menú y del árbol): se distinguen sin abrir el panel. */}
      {subject.topics.map((t, i) => {
        const here = !!path && topicDocs(t).some((d) => d.path === path)
        return (
          <Tip key={t.id} label={`${i + 1}. ${t.title}`} side="right">
            <GameLink
              to={menuRoute(subject.id, { tema: t.id })}
              aria-label={`Tema ${i + 1}: ${t.title}`}
              aria-current={here ? 'location' : undefined}
              className={cx(linkClass, 'text-sm font-semibold tabular-nums', here && 'bg-inverse text-on-inverse hover:bg-inverse hover:text-on-inverse')}
            >
              {i + 1}
            </GameLink>
          </Tip>
        )
      })}
      <Tip label="Apuntes de la materia" side="right">
        <Link to={notesRoute(subject.id)} className={linkClass} aria-label="Apuntes de la materia">
          <NotebookPen size={16} aria-hidden className="text-note" />
        </Link>
      </Tip>
      <div className="mt-auto flex flex-col items-center gap-2">
        <Tip label={`${done} de ${total} completados`} side="right">
          <span tabIndex={0} className="rounded-full">
            <ProgressRing ratio={ratio} size={28} stroke={2.5} label={`${done} de ${total} completados`} />
          </span>
        </Tip>
        <IconButton label="Expandir navegación" tip="Expandir (Alt B)" onClick={onExpand}>
          <PanelLeftOpen size={17} aria-hidden />
        </IconButton>
      </div>
    </nav>
  )
}

/**
 * Sidebar de escritorio: un widget con contorno apoyado sobre el papel, despegado del borde.
 * Ocupa espacio en el flujo y anima su ancho una sola vez al contraer/expandir: el contenido se acomoda
 * con el mismo movimiento, sin saltos.
 */
export function Sidebar(props: SubjectContext) {
  const collapsed = useUi((s) => s.sidebarCollapsed)
  const toggle = useUi((s) => s.toggleSidebar)
  return (
    <aside
      className="material-side sticky top-[var(--height-header)] mb-4 ml-3 hidden h-[calc(100dvh-var(--height-header)-1rem)] shrink-0 overflow-hidden transition-[width] duration-300 ease-[var(--ease-out)] md:block"
      style={{ width: collapsed ? 'var(--width-rail)' : 'var(--width-sidebar)' }}
    >
      {collapsed ? <SidebarRail {...props} onExpand={toggle} /> : <SidebarPanel {...props} onCollapse={toggle} morph />}
    </aside>
  )
}
