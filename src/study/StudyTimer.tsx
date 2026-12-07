import { useEffect, useState } from 'react'
import { Pause, Play, RotateCcw, Timer } from 'lucide-react'
import { InkIcon } from '../ui/InkIcon.tsx'
import { timerElapsed, useUi } from '../lib/store.ts'
import { Tip, cx } from '../ui/primitives.tsx'

const format = (ms: number) => {
  const s = Math.floor(ms / 1000)
  const h = Math.floor(s / 3600)
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
  const ss = String(s % 60).padStart(2, '0')
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`
}

/** El tiempo en siete segmentos: los dos puntos laten mientras corre y el segundo nuevo cae en su lugar. */
function Clock({ ms, running }: { ms: number; running: boolean }) {
  const text = format(ms)
  const cut = text.lastIndexOf(':')
  return (
    <>
      {text.slice(0, cut)}
      <span className={cx(running && 'digits-blink')}>:</span>
      <span key={running ? text.slice(cut + 1) : 'quieto'} className={cx(running && 'digits-tick')}>
        {text.slice(cut + 1)}
      </span>
    </>
  )
}

/** Estado del cronómetro. Solo quien lo usa se re-renderiza cada segundo, y solo mientras corre. */
function useTimer() {
  const startedAt = useUi((s) => s.timerStartedAt)
  const accumulated = useUi((s) => s.timerAccumulated)
  const toggle = useUi((s) => s.toggleTimer)
  const reset = useUi((s) => s.resetTimer)
  const [now, setNow] = useState(Date.now)
  const running = startedAt !== null

  useEffect(() => {
    if (!running) return
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [running])

  const elapsed = timerElapsed({ timerAccumulated: accumulated, timerStartedAt: startedAt }, now)
  return { running, elapsed, idle: !running && elapsed === 0, toggle, reset }
}

/** Widget "Focus" del panel derecho: el mismo cronómetro, grande y en siete segmentos. */
export function FocusWidget() {
  const { running, elapsed, idle, toggle, reset } = useTimer()
  return (
    <section aria-label="Cronómetro de estudio" className="widget widget-lift p-4">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
          <InkIcon name="reloj" size={20} /> Focus
        </h2>
        {!idle && (
          <button type="button" onClick={reset} aria-label="Reiniciar cronómetro" className="pressable tap inline-flex size-7 items-center justify-center rounded-md text-ink-3 hover:text-ink">
            <RotateCcw size={13} aria-hidden />
          </button>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="digits text-[2rem] leading-none text-ink" aria-live="off">
          <Clock ms={elapsed} running={running} />
        </span>
        <button type="button" onClick={toggle} aria-pressed={running} aria-label={running ? 'Pausar cronómetro' : 'Iniciar cronómetro'} className="btn btn-primary min-h-10 rounded-full px-5">
          <span key={String(running)} className="icon-swap inline-flex">{running ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}</span>
        </button>
      </div>
    </section>
  )
}

/** Cronómetro compacto del header. */
export function StudyTimer() {
  const { running, elapsed, idle, toggle, reset } = useTimer()

  return (
    <div
      role="group"
      aria-label="Temporizador de estudio"
      className={cx(
        'flex h-10 items-center rounded-md border-2 px-1 transition-colors duration-200',
        running ? 'border-outline bg-surface shadow-[var(--shadow-pop)]' : 'border-transparent',
      )}
    >
      <Tip label={running ? 'Pausar (Alt P)' : idle ? 'Iniciar temporizador (Alt P)' : 'Reanudar (Alt P)'}>
        <button
          type="button"
          onClick={toggle}
          aria-label={running ? 'Pausar temporizador' : 'Iniciar temporizador'}
          aria-pressed={running}
          className="pressable tap inline-flex h-7 items-center gap-1.5 rounded-md px-1.5 text-ink-2 hover:text-ink"
        >
          {running ? <Pause size={15} aria-hidden /> : idle ? <Timer size={17} aria-hidden /> : <Play size={15} aria-hidden />}
          {!idle && (
            <span className={cx('digits text-sm', running ? 'text-ink' : 'text-ink-2')} aria-live="off">
              <Clock ms={elapsed} running={running} />
            </span>
          )}
        </button>
      </Tip>
      {!idle && (
        <Tip label="Reiniciar">
          <button type="button" onClick={reset} aria-label="Reiniciar temporizador" className="pressable tap inline-flex size-7 items-center justify-center rounded-md text-ink-3 hover:text-ink">
            <RotateCcw size={13} aria-hidden />
          </button>
        </Tip>
      )}
    </div>
  )
}
