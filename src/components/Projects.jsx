import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react'
import Section from './Section.jsx'
import Reveal from './Reveal.jsx'
import ProjectModal from './ProjectModal.jsx'
import BookSpread from './ProjectBook.jsx'
import { projectFilters, projects } from '../data/content.js'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [activeId, setActiveId] = useState(null)
  const [page, setPage] = useState(0)
  const bookTrack = useRef(null)
  const bookRef = useRef(null)

  // the scroll track is as tall as the book plus one scroll step per page turn
  useEffect(() => {
    const book = bookRef.current
    if (!book || typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(() => bookTrack.current?.style.setProperty('--book-height', `${book.offsetHeight}px`))
    observer.observe(book)
    return () => observer.disconnect()
  }, [])

  const changeFilter = (value) => {
    setPage(0)
    setFilter(value)
  }

  // The command palette asks for a project by id.
  useEffect(() => {
    const onOpen = (event) => {
      setFilter('All')
      setPage(Math.max(0, projects.findIndex((p) => p.id === event.detail)))
      setActiveId(event.detail)
    }
    window.addEventListener('open-project', onOpen)
    return () => window.removeEventListener('open-project', onOpen)
  }, [])

  const visible = projects.filter((p) => filter === 'All' || p.categories.includes(filter))
  const countFor = (f) => (f === 'All' ? projects.length : projects.filter((p) => p.categories.includes(f)).length)
  const active = projects.find((p) => p.id === activeId)
  const current = visible[Math.min(page, visible.length - 1)]

  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const track = bookTrack.current
        if (!track || document.querySelector('dialog[open]')) return
        const distance = -track.getBoundingClientRect().top + 90
        const step = window.innerHeight * 0.85
        setPage(Math.max(0, Math.min(visible.length - 1, Math.floor(distance / step))))
      })
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [visible.length])

  const turnPage = (direction) => {
    const next = page + direction
    if (next < 0 || next >= visible.length) return
    const track = bookTrack.current
    if (track) window.scrollTo({ top: window.scrollY + track.getBoundingClientRect().top - 90 + next * window.innerHeight * 0.85 + 2, behavior: 'instant' })
    setPage(next)
  }

  return (
    <Section
      id="projects"
      index={3}
      label="Projects"
      title={<>Selected <em>projects</em></>}
      subtitle="A book of things I’ve built. Turn the page to explore the next project."
    >
      <Reveal className="filter-bar" role="group" aria-label="Filter projects by category">
        {projectFilters.map((f) => (
          <button key={f} type="button" className="filter-chip" aria-pressed={filter === f} onClick={() => changeFilter(f)}>
            {f}
            <span className="count">{countFor(f)}</span>
          </button>
        ))}
      </Reveal>
      <p className="sr-only" role="status">
        Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        {filter !== 'All' ? ` in ${filter}` : ''}
      </p>

      <p className="book-scroll-hint">Scroll down to turn the pages ↓</p>
      <div ref={bookTrack} className="book-scroll-track" style={{ '--book-steps': visible.length - 1 }}>
      <div ref={bookRef} className="project-book" role="region" aria-label="Project book" tabIndex={0}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault()
            turnPage(event.key === 'ArrowRight' ? 1 : -1)
          }
        }}>
        <div className="book-heading"><BookOpen size={18} aria-hidden="true" /><span>THE PROJECT COLLECTION</span><span>VOL. 01</span></div>
        <BookSpread key={filter} items={visible} page={page} onOpen={setActiveId} />
        <nav className="book-navigation" aria-label="Project pages">
          <button className="btn btn-secondary btn-sm" type="button" disabled={page === 0} onClick={() => turnPage(-1)}><ArrowLeft size={17} aria-hidden="true" /> Previous</button>
          <span className="book-page-count" role="status" aria-live="polite">Page {page + 1} of {visible.length}<span>{current?.name}</span></span>
          <button className="btn btn-primary btn-sm" type="button" disabled={page >= visible.length - 1} onClick={() => turnPage(1)}>Next project <ArrowRight size={17} aria-hidden="true" /></button>
        </nav>
      </div>
      </div>

      {active && <ProjectModal key={active.id} project={active} onClose={() => setActiveId(null)} />}
    </Section>
  )
}
