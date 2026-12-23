import { useEffect } from 'react'

// Calls onP(progress 0..1, element) while the tall element scrolls past a sticky child.
export function useScrollProgress(ref, onP) {
  useEffect(() => {
    let raf = 0
    const run = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight
      onP(total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0, el)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(run) }
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    run()
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }) // eslint-disable-line react-hooks/exhaustive-deps
}
