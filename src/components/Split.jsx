import { useEffect, useRef } from 'react'

// Headline whose letters rise into place; plays on mount (`immediate`) or when scrolled into view.
export default function Split({ as: T = 'h2', text, className = '', immediate = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (immediate) {
      const t = setTimeout(() => el.classList.add('in'), 120)
      return () => clearTimeout(t)
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect() } }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [immediate])

  let i = 0
  const words = text.split(' ')
  return (
    <T ref={ref} className={`split ${className}`.trim()} aria-label={text}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden="true">
          <span className="wd">{[...w].map((ch, ci) => <span className="l" style={{ '--i': i++ }} key={ci}>{ch}</span>)}</span>
          {wi < words.length - 1 && ' '}
        </span>
      ))}
    </T>
  )
}
