import Icon from '../components/Icon'
import { HOME_CARDS, track } from '../data'

export default function HomePage() {
  return (
    <section className="v on">
      <div className="hero"><div className="w">
        <span className="tag">Standard Gasshield Pvt. Ltd.</span>
        <h1>Ensuring Safety.<br />Engineering Trust.<br />Since 1967.</h1>
        <p>India’s leading supplier of cylinder handling equipment and gas safety solutions, trusted by industries across the nation for over five decades.</p>
        <div className="cta">
          <a className="btn fill" href="/products" onClick={() => track('hero_explore_products')}>Explore Our Products</a>
          <a className="btn ghost" href="/contact" onClick={() => track('hero_get_in_touch')}>Get in Touch</a>
        </div>
        <span className="ph">Banner slot: 10-second video of industrial machines, plants and OEM factories</span>
        <div className="cert"><span>ISO 9001:2015</span><span>ISO 45001:2018</span><span>TÜV NORD certified</span></div>
      </div></div>
      <div className="sec"><div className="w">
        <h2>Our Product Range</h2>
        <p className="sub">Engineered for safety. Built for reliability. Designed for the gas industry.</p>
        <div className="grid">
          {HOME_CARDS.map(([ic, t, h, p]) => (
            <a key={t} className="card" href="/products" onClick={() => track(t)}>
              <Icon id={ic} /><h3>{h}</h3><p>{p}</p><span className="more">View products →</span>
            </a>
          ))}
        </div>
      </div></div>
      <div className="sec alt"><div className="w">
        <h2>Key Clientele</h2>
        <p className="sub">Add 8–12 client logos here (with permission), as competitors such as PTR Group do.</p>
        <div className="logos">{[...Array(6)].map((_, i) => <div key={i}>Client logo</div>)}</div>
      </div></div>
    </section>
  )
}
