import { useEffect, useState } from 'react'
import Sprite from './components/Sprite'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import LegacyPage from './pages/LegacyPage'
import ProductsPage from './pages/ProductsPage'
import ContactPage from './pages/ContactPage'
import { VIEWS, track } from './data'

const PAGES = { home: HomePage, about: AboutPage, legacy: LegacyPage, products: ProductsPage, contact: ContactPage }
const REVEAL = '.sec h2,.sec .sub,.grid>*,.cat>*,.dd>*,.logos>*,.tl>*,.photo,.split>div:not(.photo)>:not(h2),form,.ok'

// "/brochure" is an anchor inside the products page, not a page of its own.
const readPath = () => {
  const h = location.pathname.replace(/^\/|\/$/g, '') || 'home'
  if (h === 'brochure') return { view: 'products', anchor: 'brochure' }
  return { view: VIEWS.includes(h) ? h : 'home', anchor: null }
}

export default function App() {
  const [{ view, anchor }, setRoute] = useState(readPath)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onPop = () => { setRoute(readPath()); setMenuOpen(false) }
    // Client-side navigation for internal links (no full page reload, no #).
    const onClick = (e) => {
      const a = e.target.closest?.('a')
      const href = a?.getAttribute('href')
      if (!href || !href.startsWith('/') || a.target || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
      e.preventDefault()
      if (href !== location.pathname) history.pushState({}, '', href)
      onPop()
    }
    const onScroll = () => setScrolled(window.scrollY > 8)
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    const mq = matchMedia('(min-width:900px)')
    const onMq = (m) => m.matches && setMenuOpen(false)
    addEventListener('popstate', onPop)
    addEventListener('click', onClick)
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      removeEventListener('popstate', onPop)
      removeEventListener('click', onClick)
      removeEventListener('scroll', onScroll)
      removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [])

  useEffect(() => { document.documentElement.classList.toggle('menu-open', menuOpen) }, [menuOpen])

  // Scroll position, analytics and scroll-reveal on every page change.
  useEffect(() => {
    track('page_view', { page: view })
    if (anchor) setTimeout(() => document.getElementById(anchor)?.scrollIntoView(), 30)
    else window.scrollTo(0, 0)

    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.12, rootMargin: '0px 0px -4% 0px' })
    document.querySelectorAll(REVEAL).forEach((el, i) => {
      el.classList.add('reveal')
      el.style.setProperty('--d', Math.min((i % 6) * 70, 350) + 'ms')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [view, anchor])

  const Page = PAGES[view]
  return (
    <>
      <Sprite />
      <Header view={view} menuOpen={menuOpen} setMenuOpen={setMenuOpen} scrolled={scrolled} />
      <Page key={view} />
      <Footer />
    </>
  )
}
