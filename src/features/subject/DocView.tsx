import { useMemo } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, Download, ExternalLink } from 'lucide-react'
import type { DocNode, Topic } from '../../../shared/types.ts'
import { navLabel } from '../../../shared/docs.ts'
import { fileUrl, useMarkdown } from '../../lib/api.ts'
import { KIND_LABEL, docRoute, locateDoc, menuRoute, subjectRoute, topicDocs } from '../../lib/subject.ts'
import { useSubjectContext } from '../../layouts/SubjectLayout.tsx'
import { MarkdownView } from '../../content/MarkdownView.tsx'
import { DiagramFigure } from '../../content/DiagramFigure.tsx'
import { linkedImages, stripLeadingTitle } from '../../content/paths.ts'
import { DelayedSkeleton, ErrorState, cx } from '../../ui/primitives.tsx'
import { ProgressToggle } from '../../study/ProgressToggle.tsx'
import { DocNotes } from '../../study/DocNotes.tsx'
import { useDocNeighbors } from './useDocNeighbors.ts'
import { GameLink } from '../../game/transition.tsx'
import { DocRail } from './DocRail.tsx'
import { LineArt } from '../../ui/LineArt.tsx'

/** Título con el subrayado a mano bajo la última palabra. */
function Squiggle({ title }: { title: string }) {
  const cut = title.lastIndexOf(' ')
  const head = cut > 0 ? title.slice(0, cut + 1) : ''
  const last = cut > 0 ? title.slice(cut + 1) : title
  return (
    <>
      {head}
      <span className="relative inline-block whitespace-nowrap">
        {last}
        <svg aria-hidden viewBox="0 0 120 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-ink">
          <path d="M2 8 C 20 2, 35 12, 55 6 S 90 2, 118 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </span>
    </>
  )
}

function MdBody({ subject, doc }: { subject: string; doc: DocNode }) {
  const md = useMarkdown(subject, doc.path)
  const body = useMemo(() => (md.data ? stripLeadingTitle(md.data, doc.title) : ''), [md.data, doc.title])
  // Diagramas del documento que el propio Markdown no enlaza: se muestran al final.
  const extra = useMemo(() => {
    const linked = new Set(md.data ? linkedImages(doc.path, md.data) : [])
    return doc.assets.filter((a) => !linked.has(a))
  }, [md.data, doc])

  if (md.isPending) return <DelayedSkeleton />
  if (md.isError) return <ErrorState title="No se pudo abrir el documento" message={md.error.message} onRetry={() => md.refetch()} />
  return (
    <>
      <MarkdownView subject={subject} docPath={doc.path} title={doc.title} markdown={body} />
      {extra.length > 0 && <DiagramFigure subject={subject} assets={extra} title={doc.title} />}
    </>
  )
}

/** Formatos que el navegador no muestra dentro de la app: se ofrece abrir o descargar el archivo local. */
function FileBody({ subject, doc }: { subject: string; doc: DocNode }) {
  const url = fileUrl(subject, doc.path)
  return (
    <div className="space-y-5">
      {doc.format === 'pdf' && <iframe src={url} title={doc.title} className="h-[78vh] w-full rounded-[var(--radius-md)] border-2 border-outline bg-surface" />}
      {doc.format === 'image' && <DiagramFigure subject={subject} assets={[doc.path]} title={doc.title} />}
      {doc.format === 'other' && (
        <p className="text-ink-2">Este formato todavía no se puede mostrar dentro de la app. Abrilo con el programa que corresponda en tu computadora.</p>
      )}
      <div className="flex flex-wrap gap-2">
        <a href={url} target="_blank" rel="noreferrer" className="btn">
          <ExternalLink size={15} aria-hidden /> Abrir en otra pestaña
        </a>
        <a href={fileUrl(subject, doc.path, true)} className="btn">
          <Download size={15} aria-hidden /> Descargar
        </a>
      </div>
    </div>
  )
}

function PrevNext({ topic, position, total }: { topic?: Topic; position: number; total: number }) {
  const { subject } = useSubjectContext()
  const { prev, next, prevDoc, nextDoc } = useDocNeighbors()
  if (!prev && !next) return null
  // Cruzar a otro tema se anuncia: el salto deja de ser sorpresa.
  const topicOf = (d?: DocNode) => (d ? locateDoc(subject, d.path)?.topic : undefined)
  const prevTopic = topicOf(prevDoc)
  const nextTopic = topicOf(nextDoc)
  const prevCross = prevTopic && prevTopic.id !== topic?.id ? prevTopic : undefined
  const nextCross = nextTopic && nextTopic.id !== topic?.id ? nextTopic : undefined
  const card = 'btn group min-w-0 flex-1 flex-col items-start gap-1 px-4 py-3.5 font-normal'
  return (
    <nav aria-label="Documentos anterior y siguiente" className="mt-16 flex flex-col gap-3 sm:flex-row">
      {prev && prevDoc ? (
        <GameLink to={prev} exit={false} className={card}>
          <span className="flex items-center gap-1.5 text-xs text-ink-3">
            <ArrowLeft size={13} aria-hidden className="transition-transform group-hover:-translate-x-0.5" /> {prevCross ? `Tema anterior · ${prevCross.title}` : 'Anterior'} <span className="hidden sm:inline">· [</span>
          </span>
          <span className="truncate text-sm text-ink">{prevCross ? prevDoc.label : navLabel(prevDoc)}</span>
        </GameLink>
      ) : (
        <span className="hidden flex-1 sm:block" />
      )}
      {position >= 0 && total > 1 && (
        <span aria-hidden className="hidden shrink-0 items-center gap-1.5 self-center sm:flex">
          {total <= 12
            ? Array.from({ length: total }, (_, i) => <span key={i} className={cx('size-2 rounded-full border-2 border-outline', i === position && 'bg-inverse')} />)
            : <span className="text-xs tabular-nums text-ink-3">{position + 1} de {total}</span>}
        </span>
      )}
      {next && nextDoc && (
        <GameLink to={next} exit={false} className={cx(card, 'btn-primary sm:items-end sm:text-right')}>
          <span className="flex items-center gap-1.5 text-xs opacity-75">
            <span className="hidden sm:inline">] ·</span> {nextCross ? `Siguiente tema · ${nextCross.title}` : 'Siguiente'} <ArrowRight size={13} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="max-w-full truncate text-sm">{nextCross ? nextDoc.label : navLabel(nextDoc)}</span>
        </GameLink>
      )}
    </nav>
  )
}

export function DocView() {
  const { subject } = useSubjectContext()
  const path = useParams()['*'] ?? ''
  const loc = locateDoc(subject, path)
  // Misma consulta que el cuerpo (queda en caché): sirve para estimar los minutos de lectura.
  const md = useMarkdown(subject.id, loc?.doc.format === 'md' ? path : undefined)
  if (!loc) {
    return (
      <ErrorState
        title="Este documento ya no existe"
        message="Puede que el archivo se haya movido o renombrado. Elegí otro desde la navegación."
      />
    )
  }
  const { doc, topic, practico } = loc
  const crumbs = [
    { label: subject.meta.nombre, to: subjectRoute(subject.id) },
    ...(topic ? [{ label: topic.title, to: menuRoute(subject.id, { tema: topic.id }) }] : [{ label: 'Recursos', to: menuRoute(subject.id, { ver: 'recursos' }) }]),
    ...(practico && topic ? [{ label: practico.title, to: menuRoute(subject.id, { tema: topic.id, tp: practico.id }) }] : []),
  ]
  const inTopic = topic ? topicDocs(topic) : []
  const position = inTopic.findIndex((d) => d.path === doc.path)
  const unit = topic ? subject.topics.findIndex((t) => t.id === topic.id) : -1
  const minutes = md.data ? Math.max(1, Math.round(md.data.split(/\s+/).length / 200)) : undefined
  const meta = [KIND_LABEL[doc.kind], minutes && `${minutes} min de lectura`, unit >= 0 && `Unidad ${unit + 1} de ${subject.topics.length}`].filter(Boolean)

  return (
    <div className="mx-3 mb-10 mt-1 gap-5 sm:mx-6 xl:grid xl:grid-cols-[minmax(0,1fr)_18rem]">
      <article className="doc-panel widget relative overflow-hidden px-4 pb-16 pt-6 sm:px-8 sm:pt-8">
        <LineArt name="lectura" className="doc-illustration absolute right-0 top-0" />
        <header className="mx-auto max-w-[var(--container-read)]">
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {unit >= 0 && topic && (
              <GameLink to={menuRoute(subject.id, { tema: topic.id })} className="chip bg-inverse text-on-inverse">
                Unidad {String(unit + 1).padStart(2, '0')}
              </GameLink>
            )}
            <span className="chip">{KIND_LABEL[doc.kind]}</span>
            <span className="ml-auto">{doc.kind !== 'recurso' && <ProgressToggle subject={subject.id} path={doc.path} compact />}</span>
          </div>
          <nav aria-label="Ubicación" className="mb-3">
            <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-ink-3">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  {i > 0 && <span aria-hidden>/</span>}
                  <GameLink to={c.to} className="rounded hover:text-ink">
                    {c.label}
                  </GameLink>
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-tight text-ink text-balance">
            <Squiggle title={doc.title} />
          </h1>
          {meta.length > 0 && (
            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-2">
              {meta.map((m, i) => (
                <span key={i} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden className="h-4 w-0.5 bg-line-strong" />}
                  {m}
                </span>
              ))}
            </p>
          )}
        </header>

        <div className="mt-10">{doc.format === 'md' ? <MdBody subject={subject.id} doc={doc} /> : <FileBody subject={subject.id} doc={doc} />}</div>

        {practico && practico.statement?.path === doc.path && practico.exercises.length > 0 && (
          <section aria-labelledby="ejercicios" className="mx-auto mt-14 max-w-[var(--container-read)]">
            <h2 id="ejercicios" className="mb-3 text-base font-semibold tracking-tight text-ink">
              Ejercicios resueltos
            </h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {practico.exercises.map((e) => (
                <li key={e.path}>
                  <Link to={docRoute(subject.id, e.path)} className="btn w-full justify-between font-normal">
                    {e.label} <ArrowRight size={13} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mx-auto max-w-[var(--container-read)]">
          {doc.kind !== 'recurso' && (
            <div className="mt-14 flex flex-col items-start gap-3 rounded-[var(--radius-md)] border-2 border-outline p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ink-2">¿Terminaste de estudiar este documento?</p>
              <ProgressToggle subject={subject.id} path={doc.path} />
            </div>
          )}
          <DocNotes subject={subject.id} docPath={doc.path} />
          <PrevNext topic={topic} position={position} total={inTopic.length} />
        </div>
      </article>
      <div className="mt-5 xl:mt-0">
        <div className="xl:sticky xl:top-[calc(var(--height-header)+0.25rem)]">
          <DocRail doc={doc} topic={topic} />
        </div>
      </div>
    </div>
  )
}
