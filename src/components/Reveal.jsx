import { useEffect, useRef, useState } from 'react'
import { whenIntroDone } from '../lib/intro.js'

// Fades/slides its children in once, the first time they scroll into view.
// The motion itself lives in CSS so prefers-reduced-motion can switch it off.
export default function Reveal({ as: Tag = 'div', delay = 0, threshold = 0.1, className = '', style, children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return undefined
    }
    let cancelWait = () => {}
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect()
          cancelWait = whenIntroDone(() => setShown(true)) // waits while the intro loader is up
        }
      },
      { threshold, rootMargin: '0px 0px -6% 0px' },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelWait()
    }
  }, [threshold])

  return (
    <Tag
      ref={ref}
      className={`reveal${shown ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
