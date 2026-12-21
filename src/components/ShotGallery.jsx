import { useState } from 'react'
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react'

// Screenshot viewer for the project detail dialog. Files that fail to load are skipped;
// if none load (or none are configured) a clearly labelled placeholder is shown.
// A parent can drive which picture shows (`index` + `onSelect`). With `reel`, the pictures roll upwards one after
// another beside a vertical progress line.
export default function ShotGallery({ shots, name, noun = 'screenshot', index: controlled, onSelect, reel = false }) {
  const [own, setOwn] = useState(0)
  const index = controlled ?? own
  const setIndex = onSelect ?? setOwn
  const [failed, setFailed] = useState({})

  const markFailed = (src) => setFailed((prev) => (prev[src] ? prev : { ...prev, [src]: true }))
  const available = shots.filter((s) => !failed[s.src])

  if (available.length === 0) {
    return (
      <div className="shot-placeholder" role="img" aria-label={`${name} ${noun}s are coming soon`}>
        <ImageOff size={28} aria-hidden="true" />
        <p>{noun === 'photo' ? 'Photos' : 'Screenshots'} coming soon</p>
      </div>
    )
  }

  const current = available[Math.min(index, available.length - 1)]
  const position = available.indexOf(current)
  const go = (delta) => setIndex((position + delta + available.length) % available.length)

  const onKeyDown = (event) => {
    if (available.length < 2) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    }
  }

  const rolling = reel && available.length > 1
  const picture = (shot, shown) => (
    <a
      key={shot.src}
      href={shot.src}
      target="_blank"
      rel="noopener noreferrer"
      className="gallery-link"
      aria-label={`Open ${noun} full size in a new tab`}
      aria-hidden={shown ? undefined : 'true'}
      tabIndex={shown ? undefined : -1}
    >
      <img src={shot.src} alt={shot.caption} decoding="async" onError={() => markFailed(shot.src)} />
    </a>
  )

  return (
    <div className="gallery" data-noun={noun} data-reel={rolling || undefined} role="group" aria-roledescription="carousel" aria-label={`${name} ${noun}s`} onKeyDown={onKeyDown}>
      <div className="gallery-frame">
        {rolling && (
          // the line fills downwards with the scroll (--p comes from the parent); one dot per picture
          <span className="gallery-rail" aria-hidden="true" style={{ '--last': available.length - 1 }}>
            <b />
            {available.map((shot, i) => (
              <i key={shot.src} className={i <= position ? 'is-on' : undefined} style={{ top: `${(i / (available.length - 1)) * 100}%` }} />
            ))}
          </span>
        )}
        <div className="gallery-stage">
          {rolling ? (
            <div className="gallery-reel" style={{ transform: `translateY(${-100 * position}%)` }}>
              {available.map((shot, i) => picture(shot, i === position))}
            </div>
          ) : (
            picture(current, true)
          )}
          {available.length > 1 && (
            <>
              <button type="button" className="gallery-nav gallery-prev" aria-label={`Previous ${noun}`} onClick={() => go(-1)}>
                <ChevronLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" className="gallery-nav gallery-next" aria-label={`Next ${noun}`} onClick={() => go(1)}>
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>

      <p className="gallery-caption" aria-live="polite">
        <span className="mono">
          {position + 1} / {available.length}
        </span>
        {current.caption}
      </p>

      {available.length > 1 && (
        <ul className="gallery-thumbs">
          {available.map((shot, i) => (
            <li key={shot.src}>
              <button
                type="button"
                className={i === position ? 'is-current' : undefined}
                aria-label={`Show ${noun} ${i + 1}: ${shot.caption}`}
                aria-current={i === position ? 'true' : undefined}
                onClick={() => setIndex(i)}
              >
                <img
                  src={shot.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={shot.position ? { objectPosition: shot.position } : undefined}
                  onError={() => markFailed(shot.src)}
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
