import { MENU, track } from '../data'

const href = (id) => (id === 'home' ? '/' : `/${id}`)

export default function Header({ view, menuOpen, setMenuOpen, scrolled }) {
  return (
    <>
      <div className="topbar">
        Cylinder Handling Equipment &amp; Gas Safety Solutions<i>|</i>
        <a href="/contact">Contact Our Team →</a>
      </div>
      <header className={scrolled ? 'scrolled' : ''}>
        <div className="bar">
          <a className="brand" href="/" onClick={() => track('nav_logo')}>
            <img src="/logo-mark.png" alt="Standard Gasshield" />
            <span>Standard Gasshield</span>
          </a>
          <button className="menu-btn" type="button" aria-expanded={menuOpen} aria-controls="drawer" onClick={() => setMenuOpen(!menuOpen)}>
            MENU <i />
          </button>
          <a className="btn sm" href="/brochure" onClick={() => track('nav_brochure')}>Request a Brochure</a>
        </div>
      </header>
      <div className="scrim" onClick={() => setMenuOpen(false)} />
      <aside className="drawer" id="drawer" aria-label="Menu" aria-hidden={!menuOpen}>
        <div className="dhead"><span>Menu</span><button className="dclose" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>×</button></div>
        {MENU.map(([id, label], i) => (
          <a key={id} className={'dl' + (view === id ? ' on' : '')} href={href(id)}><small>0{i + 1}</small>{label}</a>
        ))}
        <div className="dfoot">
          <a href="tel:+919824047764">+91 98240 47764</a>
          <a href="mailto:sales@standardgasshield.com">sales@standardgasshield.com</a>
          <a className="btn" href="/brochure">Request a Brochure</a>
        </div>
      </aside>
    </>
  )
}
