import { useEffect, useRef, useState } from 'react'

// one photo per step of scrolling
const stepPx = () => Math.max(240, Math.round(window.innerHeight * 0.5))

// Holds a block still while the page scrolls past, and moves to the next photo with each step. After the last
// photo the page carries on as normal. With reduced motion nothing is pinned and the photos are clicked through.
// Put `trackRef` on the outer element and `pinRef` on the block inside it that should stay put.
export default function useScrollPhotos(count) {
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
      // a block taller than the screen (phones) scrolls until its photos are in view, then holds there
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
