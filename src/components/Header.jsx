import { NAV, track } from '../data'

export default function Header({ view, menuOpen, setMenuOpen, scrolled }) {
  return (
    <>
      <header className={scrolled ? 'scrolled' : ''}>
        <div className="bar">
          <a className="brand" href="/" onClick={() => track('nav_logo')}>
            <img src="/logo.png" alt="Standard Gasshield logo" />
            <span>Standard Gasshield Pvt. Ltd.</span>
          </a>
          <nav aria-label="Main">
            {NAV.map(([id, label]) => (
              <a key={id} href={id === 'home' ? '/' : `/${id}`} className={view === id ? 'on' : ''} onClick={() => track('nav_' + id)}>{label}</a>
            ))}
          </nav>
          <div className="right">
            <a className="btn" href="/contact" onClick={() => track('nav_contact')}>Contact Us</a>
            <a className="btn fill" href="/" onClick={(e) => { e.preventDefault(); track('nav_portal') }}>Portal</a>
          </div>
          <button className="burger" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="drawer" onClick={() => setMenuOpen(!menuOpen)}>
            <i /><i /><i />
          </button>
        </div>
      </header>
      <div className="scrim" onClick={() => setMenuOpen(false)} />
      <aside className="drawer" id="drawer" aria-label="Menu" aria-hidden={!menuOpen}>
        <div className="dhead">Menu</div>
        {[...NAV, ['contact', 'Contact Us']].map(([id, label]) => (
          <a key={id} className={'dl' + (view === id ? ' on' : '')} href={id === 'home' ? '/' : `/${id}`}>{label}</a>
        ))}
        <a className="btn fill" href="/" onClick={(e) => e.preventDefault()}>Portal</a>
      </aside>
    </>
  )
}
