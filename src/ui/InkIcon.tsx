import type { ReactNode } from 'react'

/**
 * Emojis propios de System OS: tinta en trazo grueso con algún relleno sólido, como las ilustraciones.
 * Usan currentColor, así que siguen el tema sin filtros. Grilla de 24 × 24 y trazo de 2.
 */
const F = { fill: 'currentColor', stroke: 'none' } as const

const ICONS = {
  /** Completado: sello de tinta con un check. */
  sello: (
    <>
      <path d="M12 3.2c2.6-.1 4.7 1 6.1 2.8 1.5 1.9 2 4.3 1.5 6.6-.5 2.4-2.1 4.4-4.3 5.5-2.3 1.1-5 1.1-7.2-.1C6 16.9 4.5 14.8 4.1 12.4 3.7 9.9 4.4 7.4 6.1 5.6 7.6 4 9.7 3.3 12 3.2Z" />
      <path className="ink-check" pathLength={1} d="M8.3 12.2l2.6 2.6 4.9-5.6" />
      {/* Gotas de tinta: lo distinguen de un check genérico. */}
      <circle {...F} cx="20.6" cy="3.9" r="1.1" />
      <circle {...F} cx="22.2" cy="6.6" r="0.6" />
    </>
  ),
  /** En curso: lápiz con la punta entintada. */
  lapiz: (
    <>
      <path d="M15.5 4.5l4 4L9 19l-5 1 1-5Z" />
      <path d="M13.3 6.7l4 4" />
      <path {...F} d="M3.6 20.4l.9-4.4 3.5 3.5Z" />
    </>
  ),
  /** Pendiente: hoja en blanco con la esquina doblada. */
  hoja: (
    <>
      <path d="M6 3.5h8l4 4v13H6Z" />
      <path {...F} d="M14 3.5v4h4Z" />
    </>
  ),
  /** Racha: llama con el corazón relleno. */
  llama: (
    <>
      <path d="M12 21c-3.6 0-6-2.4-6-5.6 0-2.7 1.6-4.4 3-6 .9-1 1.5-2.3 1.3-4.4 2.9 1.4 4.6 3.9 4.6 6.3.8-.5 1.3-1.4 1.4-2.5 1.3 1.4 1.7 3.2 1.7 4.6 0 4.6-2.4 7.6-6 7.6Z" />
      <path {...F} d="M12 21c-1.7 0-2.8-1.1-2.8-2.6 0-1.6 1.3-2.6 2.1-3.9.9 1 3.5 2.2 3.5 4 0 1.5-1.1 2.5-2.8 2.5Z" />
    </>
  ),
  /** Apunte: libreta con lomo relleno. */
  libreta: (
    <>
      <path d="M6 3.5h11.5v17H6Z" />
      <path {...F} d="M5 3h4v18.5H5Z" />
      <path d="M11.5 8.5h3.5M11.5 12h3.5" />
    </>
  ),
  /** Favorito: marcador de página con la banda superior rellena. */
  marcador: (
    <>
      <path d="M7 3.5h10v17l-5-4-5 4Z" />
      <path {...F} d="M6 2.5h12v5H6Z" />
    </>
  ),
  /** Examen: reloj de arena cayendo. */
  reloj: (
    <>
      <path d="M6 3.5h12M6 20.5h12" />
      <path d="M7.5 3.5c0 4 4.5 5.5 4.5 8.5s-4.5 4.5-4.5 8.5M16.5 3.5c0 4-4.5 5.5-4.5 8.5s4.5 4.5 4.5 8.5" />
      <path {...F} d="M9.6 7h4.8c-.5 1-1.4 1.8-2.4 2.5-1-.7-1.9-1.5-2.4-2.5ZM8.8 20.5c.3-2 1.7-3.3 3.2-3.7 1.5.4 2.9 1.7 3.2 3.7Z" />
    </>
  ),
  /** Idea: lamparita con destellos. */
  idea: (
    <>
      <path d="M9 16.5c0-2-3-3.4-3-7a6 6 0 0 1 12 0c0 3.6-3 5-3 7Z" />
      <path d="M9.5 19.2h5M10.5 21.7h3M10.3 13l1.7-2 1.7 2" />
      <path d="M2.3 9.5h1.2M20.5 9.5h1.2M4.4 3.4l.9.9M19.6 3.4l-.9.9" />
    </>
  ),
  /** Matemática Financiera: calculadora. */
  calculadora: (
    <>
      <rect x="5.5" y="2.5" width="13" height="19" rx="2.2" />
      <path {...F} d="M8 5h8v4H8Z" />
      <g {...F}>
        <circle cx="9" cy="12.5" r="1.1" />
        <circle cx="12" cy="12.5" r="1.1" />
        <circle cx="15" cy="12.5" r="1.1" />
        <circle cx="9" cy="15.7" r="1.1" />
        <circle cx="12" cy="15.7" r="1.1" />
        <circle cx="9" cy="18.9" r="1.1" />
        <circle cx="12" cy="18.9" r="1.1" />
        <rect x="14" y="14.7" width="2" height="5.2" rx="1" />
      </g>
    </>
  ),
  /** Contabilidad: libro mayor abierto, con la T de la cuenta. */
  mayor: (
    <>
      <path d="M12 6c-2-1.6-5-2-8.5-1.5v14c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5v-14C17 4 14 4.4 12 6Z" />
      <path d="M12 6v14M5.5 9h4.5M7.75 9v6.5M14 9.5h4.5M14 12.5h4.5M14 15.5h3" />
    </>
  ),
  /** Técnicas de Programación: llaves de código. */
  llaves: (
    <>
      <path d="M9 4c-2 0-2.5 1-2.5 3v2.5c0 1.2-.8 2.5-2 2.5 1.2 0 2 1.3 2 2.5V17c0 2 .5 3 2.5 3M15 4c2 0 2.5 1 2.5 3v2.5c0 1.2.8 2.5 2 2.5-1.2 0-2 1.3-2 2.5V17c0 2-.5 3-2.5 3" />
      <circle {...F} cx="12" cy="12" r="1.4" />
    </>
  ),
} satisfies Record<string, ReactNode>

export type InkIconName = keyof typeof ICONS
export const INK_ICON_NAMES = Object.keys(ICONS) as InkIconName[]

/** Decorativo por defecto; con `label` se anuncia como imagen. */
export function InkIcon({ name, size = 20, label, className }: { name: InkIconName; size?: number; label?: string; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {ICONS[name]}
    </svg>
  )
}

/** Emoji de cada materia según su nombre. shortcut: se deduce del nombre; si se suman materias, pasarlo a materia.json. */
export function subjectIcon(name: string): InkIconName {
  const n = name.normalize('NFD').toLowerCase()
  if (n.includes('financ') || n.includes('matem')) return 'calculadora'
  if (n.includes('contab')) return 'mayor'
  if (n.includes('program') || n.includes('tecnic')) return 'llaves'
  return 'libreta'
}

const CORNER = {
  tr: '-right-3 -top-3 rotate-[10deg]',
  tl: '-left-3 -top-3 -rotate-[8deg]',
  br: '-bottom-3 -right-3 -rotate-[6deg]',
  bl: '-bottom-3 -left-3 rotate-[8deg]',
} as const

/** Sticker decorativo apoyado sobre la esquina de una card (la card no debe recortar su contenido). */
export function InkSticker({ name, corner = 'tr', className }: { name: InkIconName; corner?: keyof typeof CORNER; className?: string }) {
  return (
    <span
      aria-hidden
      className={`ink-sticker pointer-events-none absolute z-10 grid size-[3.25rem] place-items-center rounded-full border-2 border-outline bg-surface text-ink shadow-[var(--shadow-pop)] ${CORNER[corner]} ${className ?? ''}`}
    >
      <InkIcon name={name} size={26} />
    </span>
  )
}

/** Pantalla vacía: un emoji grande y el mensaje. */
export function InkEmpty({ icon, children, className }: { icon: InkIconName; children: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-3 px-4 py-6 text-center text-sm leading-relaxed text-ink-3 ${className ?? ''}`}>
      <span aria-hidden className="ink-float grid size-20 place-items-center rounded-full border-2 border-outline bg-surface text-ink shadow-[var(--shadow-pop)]">
        <InkIcon name={icon} size={40} />
      </span>
      <div>{children}</div>
    </div>
  )
}
