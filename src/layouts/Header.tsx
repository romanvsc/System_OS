import { Link, useMatch } from 'react-router'
import { Menu, Moon, NotebookPen, Search, Settings2, Sun } from 'lucide-react'
import { STATIC, useSubjects } from '../lib/api.ts'
import { useUi } from '../lib/store.ts'
import { IconButton, Kbd, Tip, cx } from '../ui/primitives.tsx'
import { StudyTimer } from '../study/StudyTimer.tsx'
import { GameLink } from '../game/transition.tsx'

export function BrandMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <rect width="32" height="32" rx="9" fill="var(--color-inverse)" />
      <path
        d="M9 21.5c2.2 1.6 4.4 2.3 6.8 2.3 3.4 0 5.6-1.7 5.6-4.3 0-5.6-11.6-3.4-11.6-9 0-2.5 2.2-4.3 5.5-4.3 2.1 0 4 .6 5.8 1.8"
        fill="none"
        stroke="var(--color-on-inverse)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Indicador discreto: el servidor local responde (todo corre en esta computadora). */
function LocalStatus() {
  const { isError, isSuccess } = useSubjects()
  const label = STATIC ? 'Datos guardados en este dispositivo' : isError ? 'Servidor local detenido' : 'Funcionando en local, sin internet'
  return (
    <Tip label={label}>
      <span tabIndex={0} className="ml-1 hidden items-center gap-1.5 rounded-full border-2 border-outline px-3 py-1 text-xs font-medium text-ink lg:inline-flex" aria-label={label}>
        <span className={cx('size-1.5 rounded-full', isError ? 'bg-danger' : isSuccess ? 'bg-done/80' : 'bg-ink-3')} />
        Local
      </span>
    </Tip>
  )
}

export function Header() {
  const inSubject = useMatch('/m/:subject/*')
  const onHome = useMatch('/')
  const onSubjectMenu = useMatch('/m/:subject')
  const titleScreen = !!(onHome || onSubjectMenu)
  const setPalette = useUi((s) => s.setPalette)
  const setDrawer = useUi((s) => s.setDrawer)
  const setSettings = useUi((s) => s.setSettings)
  const theme = useUi((s) => s.theme)
  const setTheme = useUi((s) => s.setTheme)
  const frame = 'icon-frame'

  return (
    <header
      className={cx(
        'material-top sticky top-0 flex h-[var(--height-header)] items-center gap-2 px-3 sm:px-5',
      )}
      style={{ zIndex: 'var(--z-header)' }}
    >
      {inSubject && !titleScreen && (
        <IconButton label="Abrir navegación" tip="Navegación (Alt B)" className="enter-rise md:hidden" onClick={() => setDrawer(true)}>
          <Menu size={18} aria-hidden />
        </IconButton>
      )}
      {!titleScreen && (
      <GameLink to="/" className="enter-rise pressable tap flex items-center gap-2.5 rounded-md py-1 pr-2 text-ink" aria-label="System OS — Inicio">
        <BrandMark />
        <span className="hidden text-sm font-semibold tracking-tight sm:inline">
          System <span className="text-ink-2">OS</span>
        </span>
      </GameLink>
      )}

      <div className="flex flex-1 justify-center px-2">
        {!titleScreen && (
        <button
          type="button"
          onClick={() => setPalette(true)}
          className="enter-rise btn hidden w-full max-w-sm font-normal text-ink-3 hover:text-ink-2 sm:flex"
        >
          <Search size={15} aria-hidden />
          <span className="flex-1 text-left">Buscar materias, temas, apuntes…</span>
          <span className="flex gap-1" aria-hidden>
            <Kbd>Ctrl</Kbd>
            <Kbd>K</Kbd>
          </span>
        </button>
        )}
      </div>

      <div className="flex items-center gap-1.5">
        <IconButton label="Buscar" tip="Buscar (Ctrl K)" className={titleScreen ? undefined : 'sm:hidden'} onClick={() => setPalette(true)}>
          <Search size={18} aria-hidden />
        </IconButton>
        <StudyTimer />
        <Tip label="Mis apuntes">
          <Link
            to="/apuntes"
            aria-label="Mis apuntes"
            className={cx(frame, 'pressable tap hidden size-9 items-center justify-center rounded-md text-ink hover:bg-surface-2 sm:inline-flex')}
          >
            <NotebookPen size={17} aria-hidden />
          </Link>
        </Tip>
        <IconButton
          label={theme === 'oscuro' ? 'Usar tema claro' : 'Usar tema oscuro'}
          className={frame}
          onClick={() => setTheme(theme === 'oscuro' ? 'claro' : 'oscuro')}
        >
          <span key={theme} className="icon-swap inline-flex">{theme === 'oscuro' ? <Sun size={17} aria-hidden /> : <Moon size={17} aria-hidden />}</span>
        </IconButton>
        <IconButton label="Configuración" className={frame} onClick={() => setSettings(true)}>
          <Settings2 size={17} aria-hidden />
        </IconButton>
        <LocalStatus />
      </div>
    </header>
  )
}
