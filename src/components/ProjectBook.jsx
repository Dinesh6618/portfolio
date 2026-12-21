import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, ExternalLink } from 'lucide-react'
import { GithubIcon } from './Icons.jsx'
import { projects } from '../data/content.js'
import './ProjectCoverVideo.css'
import './ProjectBook.css'

const SLIDE_MS = 3600
const FLIP_MS = 1000
// remembered across mounts, so a missing picture is not tried again on every page turn
const brokenShots = new Set()

const numberOf = (project) => projects.indexOf(project) + 1

// Left-page picture. It plays like a short video: the project's screenshots crossfade one after another, each with a
// slow pan and zoom, and a thin progress bar shows where it is. Playback runs only while it is on screen and the tab
// is visible, and is a still first frame with reduced motion. `still` draws one frame only (used on the turning page).
// With no screenshots (or none that load) it is an abstract accent-coloured tile.
function Cover({ project, still = false, frame = 0, onSlide }) {
  const [, setFailures] = useState(0)
  const [current, setCurrent] = useState(frame)
  const [previous, setPrevious] = useState(-1)
  const [playing, setPlaying] = useState(false)
  const hostRef = useRef(null)
  const slides = project.screenshots.filter((shot) => !brokenShots.has(shot.src))
  const count = slides.length
  const active = Math.min(current, Math.max(0, count - 1))
  const Icon = project.icon

  useEffect(() => {
    onSlide?.(project.id, active)
  }, [onSlide, project.id, active])

  // play only while the cover is on screen and the tab is visible
  useEffect(() => {
    const host = hostRef.current
    if (still || !host || count < 2) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let visible = false
    const update = () => setPlaying(visible && !document.hidden)
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              visible = entry.isIntersecting
              update()
            },
            { threshold: 0.25 },
          )
    if (observer) observer.observe(host)
    else visible = true
    document.addEventListener('visibilitychange', update)
    update()
    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [still, count])

  useEffect(() => {
    if (!playing || count < 2) return undefined
    const interval = window.setInterval(() => {
      setCurrent((c) => {
        setPrevious(c)
        return (c + 1) % count
      })
    }, SLIDE_MS)
    return () => clearInterval(interval)
  }, [playing, count])

  const drawn = still ? slides.slice(active, active + 1) : slides

  return (
    <div ref={hostRef} className="project-cover" aria-hidden="true" data-playing={playing ? 'true' : 'false'}>
      <div className="shot-chrome">
        <i />
        <i />
        <i />
        <span>{project.name.toLowerCase().replace(/\s+/g, '-')}</span>
      </div>
      <div className="cover-media" data-photos={project.shotNoun === 'photo' || undefined}>
        {count > 0 ? (
          drawn.map((shot, i) => (
            <img
              key={shot.src}
              className={`cover-slide${still || i === active ? ' is-on' : ''}${!still && i === previous && i !== active ? ' is-leaving' : ''}${!still && i % 2 ? ' is-alt' : ''}`}
              src={shot.src}
              alt=""
              style={shot.position ? { objectPosition: shot.position } : undefined}
              onError={() => {
                brokenShots.add(shot.src)
                setFailures((n) => n + 1)
              }}
            />
          ))
        ) : (
          <div className="cover-art">
            <Icon size={56} strokeWidth={1.4} />
          </div>
        )}
        {count > 1 && (
          <div className="cover-progress" style={{ '--slide-ms': `${SLIDE_MS}ms` }}>
            {slides.map((shot, i) => (
              <span key={shot.src} className={i < active ? 'is-done' : i === active ? 'is-now' : undefined}>
                {i === active && playing && <b key={`${i}-${previous}`} />}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// Right-page text. It is plain printed text on purpose: it has to be readable while the page is moving.
function TextPage({ project, onOpen, titleId }) {
  const { name, tagline, icon: Icon, tech, description, features, links } = project

  return (
    <div className="project-body">
      <div className="project-top">
        <span className="icon-tile accent-tile" aria-hidden="true">
          <Icon size={20} />
        </span>
        <span className="mono project-num" aria-hidden="true">
          {String(numberOf(project)).padStart(2, '0')}
        </span>
      </div>
      <h3 id={titleId}>{name}</h3>
      <p className="tagline">{tagline}</p>
      <p className="project-desc">{description}</p>

      {tech.length > 0 && (
        <ul className="tech-list" aria-label="Technologies">
          {tech.map((t) => (
            <li key={t} className="tech-badge">
              {t}
            </li>
          ))}
        </ul>
      )}

      {features.length > 0 && (
        <ul className="feature-list" aria-label="Key features">
          {features.slice(0, 4).map((f) => (
            <li key={f}>
              <Check size={15} aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      )}

      <div className="project-actions">
        <button type="button" className="btn btn-primary btn-sm" onClick={() => onOpen?.(project.id)}>
          View details <ArrowUpRight size={16} aria-hidden="true" />
        </button>
        {links.repo ? (
          <a className="btn btn-secondary btn-sm" href={links.repo} target="_blank" rel="noopener noreferrer">
            <GithubIcon size={16} /> GitHub
          </a>
        ) : (
          <button type="button" className="btn btn-ghost btn-sm" disabled title="Repository link will be added soon">
            <GithubIcon size={16} /> GitHub · soon
          </button>
        )}
        {links.live ? (
          <a className="btn btn-secondary btn-sm" href={links.live} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={16} aria-hidden="true" /> Live demo
          </a>
        ) : (
          <button type="button" className="btn btn-ghost btn-sm" disabled title="Live demo link will be added soon">
            <ExternalLink size={16} aria-hidden="true" /> Live demo · soon
          </button>
        )}
      </div>
    </div>
  )
}

// One side of the turning sheet.
function Face({ face, side, children }) {
  return (
    <div className={`book-face book-face--${face}`} data-side={side}>
      {children && <div className="project-card">{children}</div>}
    </div>
  )
}

// The open book. `page` is the page that is wanted; when it differs from the one shown, a sheet turns over the spine.
// Forward: the right page lifts and lands on the left, carrying the next picture on its back. Backward is the mirror.
// On narrow screens there is one page, hinged on its left edge.
export default function BookSpread({ items, page, onOpen }) {
  const target = Math.max(0, Math.min(page, items.length - 1))
  const [shown, setShown] = useState(target)
  const [flip, setFlip] = useState(null)
  const slideOf = useRef({})
  const rememberSlide = useCallback((id, index) => {
    slideOf.current[id] = index
  }, [])

  // before paint, so the sheet is in place the moment the page underneath changes
  useLayoutEffect(() => {
    if (flip || target === shown) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(target)
      return
    }
    setFlip({
      from: shown,
      to: target,
      narrow: window.matchMedia('(max-width: 760px)').matches,
      frame: slideOf.current[items[shown].id] || 0,
    })
  }, [flip, target, shown, items])

  const finish = useCallback(() => {
    if (!flip) return
    setShown(flip.to)
    setFlip(null)
  }, [flip])

  // in case the browser never reports the end of the animation
  useEffect(() => {
    if (!flip) return undefined
    const timer = window.setTimeout(finish, FLIP_MS + 300)
    return () => clearTimeout(timer)
  }, [flip, finish])

  const forward = Boolean(flip) && flip.to > flip.from
  const from = flip && items[flip.from]
  const to = flip && items[flip.to]

  // what lies flat under the turning sheet
  let left = items[shown]
  let right = items[shown]
  if (flip?.narrow) left = right = forward ? to : from
  else if (flip) {
    left = forward ? from : to
    right = forward ? to : from
  }

  let front = null
  let back = null
  if (flip?.narrow) {
    const sheet = forward ? from : to
    front = (
      <Face face="front" side="full">
        <Cover project={sheet} frame={forward ? flip.frame : 0} still />
        <TextPage project={sheet} />
      </Face>
    )
    back = <Face face="back" side="blank" />
  } else if (flip) {
    front = (
      <Face face="front" side={forward ? 'right' : 'left'}>
        {forward ? <TextPage project={from} /> : <Cover project={from} frame={flip.frame} still />}
      </Face>
    )
    back = (
      <Face face="back" side={forward ? 'left' : 'right'}>
        {forward ? <Cover project={to} still /> : <TextPage project={to} />}
      </Face>
    )
  }

  return (
    <div
      className="book-spread"
      data-turn={flip ? (forward ? 'forward' : 'backward') : undefined}
      data-narrow={flip?.narrow || undefined}
      aria-busy={Boolean(flip)}
      style={{ '--flip-ms': `${FLIP_MS}ms` }}
    >
      {/* every page laid on top of each other, unseen: the book keeps the height of its longest page */}
      <div className="book-sizer" aria-hidden="true" inert>
        {items.map((project) => (
          <div className="project-card" key={project.id}>
            <div className="project-cover">
              <div className="shot-chrome" />
              <div className="cover-media" />
            </div>
            <TextPage project={project} />
          </div>
        ))}
      </div>

      <article className="project-card book-live" aria-labelledby={`p-${right.id}`}>
        <Cover key={`cover-${left.id}`} project={left} onSlide={rememberSlide} />
        <TextPage key={`text-${right.id}`} project={right} onOpen={onOpen} titleId={`p-${right.id}`} />
      </article>

      {flip && (
        <>
          <div className="book-cast book-cast--lift" aria-hidden="true" />
          <div className="book-cast book-cast--land" aria-hidden="true" />
          <div
            className="book-leaf"
            aria-hidden="true"
            inert
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget) finish()
            }}
          >
            {front}
            {back}
          </div>
        </>
      )}
    </div>
  )
}
