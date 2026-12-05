import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Medal, Trophy } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import Spotlight from './Spotlight.jsx'
import Words from './Words.jsx'
import ShotGallery from './ShotGallery.jsx'
import { achievements } from '../data/content.js'

const withPhotos = achievements.filter((a) => a.photos)
const plain = achievements.filter((a) => !a.photos)

// "**words**" in the data become bold.
const withBold = (text) => text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))

// one photo per step of scrolling
const stepPx = () => Math.max(240, Math.round(window.innerHeight * 0.5))

// Holds the card still while the page scrolls past, and moves to the next photo with each step. After the last
// photo the page carries on as normal. With reduced motion nothing is pinned and the photos are clicked through.
function useScrollPhotos(count) {
  const trackRef = useRef(null)
  const pinRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [pinned] = useState(() => count > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const track = trackRef.current
    const pin = pinRef.current
    if (!pinned || !track || !pin) return undefined
    let frame = 0

    const read = () => {
      frame = 0
      const top = parseFloat(getComputedStyle(pin).top) || 0
      const progress = Math.min(count, Math.max(0, (top - track.getBoundingClientRect().top) / stepPx()))
      track.style.setProperty('--p', progress.toFixed(3))
      setIndex(Math.min(count - 1, Math.floor(progress)))
    }
    const layout = () => {
      const nav = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68
      // a card taller than the screen (phones) scrolls until its photos are in view, then holds there
      pin.style.top = `${Math.min(nav + 12, window.innerHeight - pin.offsetHeight - 12)}px`
      track.style.height = `${pin.offsetHeight + count * stepPx()}px`
      read()
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }

    const observer = new ResizeObserver(layout)
    observer.observe(pin)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', layout)
    layout()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', layout)
    }
  }, [count, pinned])

  // the arrows and thumbnails scroll to that photo's step, so the scroll position and the photo always agree
  const select = (next) => {
    if (!pinned) {
      setIndex(next)
      return
    }
    const top = parseFloat(getComputedStyle(pinRef.current).top) || 0
    const start = window.scrollY + trackRef.current.getBoundingClientRect().top - top
    window.scrollTo({ top: start + (next + 0.5) * stepPx(), behavior: 'smooth' })
  }

  return { trackRef, pinRef, index, select, pinned }
}

// A result with photos: the details on one side, and on the other the photos, which roll by one at a time
// beside a vertical line as the page scrolls.
function PhotoAward({ item, titleId, children }) {
  const { event, photos } = item
  const { trackRef, pinRef, index, select, pinned } = useScrollPhotos(photos.length)
  return (
    <article ref={trackRef} className={`feature-track${pinned ? ' is-pinned' : ''}`} aria-labelledby={titleId}>
      <div ref={pinRef} className="feature-pin">
        <Reveal>
          <Spotlight className="feature-award">
            {children}
            <div className="feature-photos">
              <ShotGallery shots={photos} name={event} noun="photo" index={index} onSelect={select} reel={pinned} />
            </div>
          </Spotlight>
        </Reveal>
      </div>
    </article>
  )
}

// Brief / Built / Team rows. Only the ones an entry has are listed.
function Facts({ item }) {
  const { brief, built, team } = item
  if (!brief && !built && !team) return null
  return (
    <dl className="feature-facts">
      {brief && (
        <div>
          <dt>Brief</dt>
          <dd>{brief}</dd>
        </div>
      )}
      {built && (
        <div>
          <dt>Built</dt>
          <dd>
            {built.href ? (
              <a href={built.href} target="_blank" rel="noopener noreferrer">
                {built.name} <ArrowRight size={15} aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : built.project ? (
              <button type="button" onClick={() => window.dispatchEvent(new CustomEvent('open-project', { detail: built.project }))}>
                {built.name} <ArrowRight size={15} aria-hidden="true" />
                <span className="sr-only"> (view project details)</span>
              </button>
            ) : (
              <strong>{built.name}</strong>
            )}
          </dd>
        </div>
      )}
      {team && (
        <div>
          <dt>Team</dt>
          <dd>
            {team.name ? (
              <>
                <strong>{team.name}</strong> — with {team.members}
              </>
            ) : (
              team.members
            )}
          </dd>
        </div>
      )}
    </dl>
  )
}

// The headline result, with all the facts.
function FeatureDetails({ item, titleId }) {
  const { event, badge, date, subtitle, text } = item
  return (
    <div>
      <p className="feature-meta">
        <span className="badge">
          <Trophy size={14} aria-hidden="true" /> {badge}
        </span>
        <time dateTime={date.iso}>{date.label}</time>
      </p>
      <h3 id={titleId}>
        <Words>{event}</Words>
      </h3>
      <p className="feature-sub">{subtitle}</p>

      <Facts item={item} />

      <p className="feature-text">
        <Words step={12}>{withBold(text)}</Words>
      </p>
    </div>
  )
}

// Icon, badge, event name and one line about it.
function Summary({ item, titleId }) {
  const { event, badge, text } = item
  return (
    <>
      <span className="award-icon" aria-hidden="true">
        <Trophy size={26} />
      </span>
      <div>
        <span className="badge">
          <Medal size={14} aria-hidden="true" /> {badge}
        </span>
        <h3 id={titleId}>
          <Words>{event}</Words>
        </h3>
        <p>
          <Words delay={120}>{text}</Words>
        </p>
      </div>
    </>
  )
}

export default function Achievements() {
  return (
    <Section
      id="achievements"
      index={6}
      label="Achievements"
      title={<>Hackathons &amp; <em>achievements</em></>}
    >
      {withPhotos.map((item, i) => {
        const titleId = `award-${i}-title`
        return (
          <PhotoAward key={item.event} item={item} titleId={titleId}>
            {item.featured ? (
              <FeatureDetails item={item} titleId={titleId} />
            ) : (
              <div className="award-details">
                <div className="award-summary">
                  <Summary item={item} titleId={titleId} />
                </div>
                <Facts item={item} />
              </div>
            )}
          </PhotoAward>
        )
      })}

      {plain.length > 0 && (
        <ul className="award-grid">
          {plain.map((item, i) => (
            <Reveal as="li" key={item.event} delay={i * 90}>
              <Spotlight className="award-card">
                <Summary item={item} />
              </Spotlight>
            </Reveal>
          ))}
        </ul>
      )}
    </Section>
  )
}
