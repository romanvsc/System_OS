import { Outlet } from 'react-router'
import * as Tooltip from '@radix-ui/react-tooltip'
import { useGlobalShortcuts } from '../app/shortcuts.ts'
import { Header } from './Header.tsx'
import { CommandPalette } from '../study/CommandPalette.tsx'
import { ShortcutsDialog } from '../study/ShortcutsDialog.tsx'
import { SettingsDialog } from '../study/SettingsDialog.tsx'
import { RouteProgress } from '../ui/RouteProgress.tsx'

export function AppShell() {
  useGlobalShortcuts()
  return (
    <Tooltip.Provider delayDuration={350} skipDelayDuration={150}>
      <RouteProgress />
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[var(--z-toast)] focus:rounded-md focus:bg-inverse focus:text-on-inverse focus:px-3 focus:py-2 focus:text-sm"
      >
        Saltar al contenido
      </a>
      <div className="relative flex min-h-dvh flex-col" style={{ zIndex: 'var(--z-base)' }}>
        <Header />
        <Outlet />
      </div>
      <CommandPalette />
      <ShortcutsDialog />
      <SettingsDialog />
    </Tooltip.Provider>
  )
}
