import { Fragment } from 'react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import Words from './Words.jsx'
import ShotGallery from './ShotGallery.jsx'
import useScrollPhotos from './useScrollPhotos.js'
import { papers } from '../data/research.js'
import './ResearchFormat.css'

// Status badge. Plain text first, so it stays readable and accessible.
function Stamp({ status, reference }) {
  return (
    <div className="paper-status">
      <p className={`stamp stamp--${status.tone}`}>
        <span className="sr-only">Status: </span>
        <strong className="stamp-label">{status.label}</strong>
        {status.sub && (
          <>
            {' '}
            <span className="stamp-sub">{status.sub}</span>
          </>
        )}
      </p>
      {reference && <p className="paper-ref">{reference}</p>}
    </div>
  )
}

// The conference photos roll by one at a time beside a vertical line as the page scrolls, with the summary of the
// work to their right.
function Conference({ id, name, photos, children }) {
  const { trackRef, pinRef, index, select, pinned } = useScrollPhotos(photos.length)
  return (
    <section ref={trackRef} className={`paper-photos${pinned ? ' is-pinned' : ''}`} aria-labelledby={`${id}-photos`}>
      <div ref={pinRef} className="paper-photos-pin">
        <h4 id={`${id}-photos`} className="paper-label">
          At the conference
        </h4>
        <div className="paper-photos-grid">
          <ShotGallery shots={photos} name={name} noun="photo" index={index} onSelect={select} reel={pinned} />
          {children && <div className="paper-story">{children}</div>}
        </div>
      </div>
    </section>
  )
}

function Paper({ paper }) {
  const { id, number, meta, status, reference, title, authors, affiliation, abstract, figure, caption, contributions, description, tech, photos } = paper
  const titleId = `${id}-title`
  // the plain-language summary: beside the photos when there are some, otherwise under the authors
  const story = (description || tech) && (
    <>
      {description && (
        <p className="paper-desc">
          <Words step={16}>{description}</Words>
        </p>
      )}
      {tech && (
        <ul className="tech-list paper-tech" aria-label="Technologies">
          {tech.map((t) => (
            <li key={t} className="tech-badge">
              {t}
            </li>
          ))}
        </ul>
      )}
    </>
  )

  return (
    <Reveal as="article" threshold={0} className="paper" aria-labelledby={titleId}>
      {/* left rail: paper number, status and where it was submitted */}
      <aside className="paper-rail">
        <p className="paper-no">{number}</p>
        <Stamp status={status} reference={reference} />
        <header className="paper-meta">
          <p className="paper-conf">
            {meta.map((item, i) => (
              <Fragment key={item.text}>
                {i > 0 && (
                  <>
                    {' '}
                    <span className="dot" aria-hidden="true">
                      ·
                    </span>{' '}
                  </>
                )}
                <span className={item.strong ? 'conf-strong' : undefined}>{item.text}</span>
              </Fragment>
            ))}
          </p>
        </header>
      </aside>

      {/* main column: title, authors, then the abstract, figure and contributions */}
      <div className="paper-main">
        <h3 id={titleId} className="paper-title">
          <Words>{title}</Words>
        </h3>

        {authors && (
          <p className="paper-authors">
            <Words>
              {authors.map((author, i) => (
                <Fragment key={author.name}>
                  {i > 0 && ', '}
                  {author.highlight ? <strong className="me">{author.name}</strong> : author.name}
                </Fragment>
              ))}
              {' · '}
              {affiliation}
            </Words>
          </p>
        )}

        {!photos && story}

        {abstract && (
          <div className="paper-body">
            <section aria-labelledby={`${id}-abstract`}>
              <h4 id={`${id}-abstract`} className="paper-label">
                Abstract
              </h4>
              <p className="paper-abstract">
                <span className="dropcap">{abstract[0]}</span>
                <Words step={16}>{abstract.slice(1)}</Words>
              </p>
            </section>

            {caption &&
              (figure?.src ? (
                <figure className="paper-figure">
                  <img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} loading="lazy" decoding="async" />
                  <figcaption>
                    <span className="fig-no">{caption.label}</span> — {caption.text}
                  </figcaption>
                </figure>
              ) : (
                <p className="paper-caption">
                  <span className="fig-no">{caption.label}</span> — {caption.text}
                </p>
              ))}

            {contributions && (
              <section aria-labelledby={`${id}-contrib`}>
                <h4 id={`${id}-contrib`} className="paper-label">
                  Contributions
                </h4>
                <ol className="contrib">
                  {contributions.map((text, i) => (
                    <li key={text}>
                      <span className="contrib-no" aria-hidden="true">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="contrib-text">
                        <Words>{text}</Words>
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {photos && (
              <Conference id={id} name={status.sub} photos={photos}>
                {story}
              </Conference>
            )}
          </div>
        )}
      </div>
    </Reveal>
  )
}

export default function Research() {
  return (
    <Section
      id="research"
      index={4}
      label="Research"
      title={
        <>
          Research <em>papers</em>
        </>
      }
      subtitle="One paper, presented at AIFB 2026."
    >
      <div className="papers">
        {papers.map((paper) => (
          <Paper key={paper.id} paper={paper} />
        ))}
      </div>
    </Section>
  )
}
