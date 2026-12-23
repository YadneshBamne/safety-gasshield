import Art from './Art'
import Btn from './Btn'
import { CATEGORIES, track } from '../data'

const MAIN = [['/', 'Home', 'home'], ['/about', 'About Us', 'about'], ['/legacy', 'Our Legacy', 'legacy'], ['/products', 'Products', 'products'], ['/contact', 'Contact Us', 'contact']]

export default function Header({ view, menuOpen, setMenuOpen }) {
  return (
    <>
      <div className="navbar">
        <div className="topbar">
          <span className="hm">Cylinder Handling Equipment &amp; Gas Safety Solutions</span><i className="hm">|</i>
          <a href="/contact">Contact Our Team
            <svg viewBox="0 0 16 16"><path d="M3 8h9M8 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
          </a>
        </div>
        <div className="w nav-in">
          <a className="logo" href="/" onClick={() => track('nav_logo')}><img src="/logo-mark.png" alt="Standard Gasshield" /><span>Standard Gasshield</span></a>
          <div className="nav-r">
            <button className="menu-btn" type="button" aria-expanded={menuOpen} aria-controls="mega" onClick={() => setMenuOpen(!menuOpen)}>
              Menu <i />
            </button>
            <Btn href="/brochure" onClick={() => track('nav_brochure')}>Request a Brochure</Btn>
          </div>
        </div>
        <div className="mega" id="mega">
          <div className="w">
            <div className="panel" aria-hidden={!menuOpen}>
              <button className="mclose" type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>×</button>
              <div className="mlinks">
                <div className="mcol">
                  <h4>Main pages</h4>
                  <ul>{MAIN.map(([h, l, id]) => <li key={id}><a className={view === id ? 'on' : ''} href={h}>{l}</a></li>)}</ul>
                </div>
                <div className="mcol">
                  <h4>Products</h4>
                  <ul>{CATEGORIES.slice(0, 6).map(([, t]) => <li key={t}><a href="/products">{t}</a></li>)}</ul>
                </div>
                <div className="mcol">
                  <h4>Company</h4>
                  <ul>
                    <li><a href="/brochure">Request a Brochure</a></li>
                    <li><a href="/products">Safety Do’s &amp; Don’ts</a></li>
                    <li><a href="tel:+919824047764">+91 98240 47764</a></li>
                    <li><a href="mailto:sales@standardgasshield.com">sales@standardgasshield.com</a></li>
                  </ul>
                </div>
              </div>
              <a className="mpromo" href="/brochure">
                <Art id="i-shield" />
                <b>Request our brochure</b>
                <span>Full specifications for every product range.</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="mscrim" onClick={() => setMenuOpen(false)} />
    </>
  )
}
