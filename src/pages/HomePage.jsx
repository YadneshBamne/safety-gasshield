import { useRef, useState } from 'react'
import Art from '../components/Art'
import BrochureForm from '../components/BrochureForm'
import { CAPABILITIES, CATEGORIES, CLIENTS, DIFFS, INDUSTRIES, STEPS, track } from '../data'

export default function HomePage() {
  const track1 = useRef(null)
  const [open, setOpen] = useState(0)
  const scroll = (d) => track1.current?.scrollBy({ left: d * 400, behavior: 'smooth' })

  return (
    <section className="v">
      <div className="hero">
        <div className="gridlines" />
        <div className="art-bg"><svg><use href="#i-gas" /></svg></div>
        <div className="w in">
          <div>
            <span className="eyebrow">Standard Gasshield Pvt. Ltd.</span>
            <h1>Ensuring Safety. Engineering Trust. Since 1967.</h1>
            <p className="lede">India’s leading supplier of cylinder handling equipment and gas safety solutions, trusted by industries across the nation for over five decades.</p>
            <div className="cta">
              <a className="btn" href="/products" onClick={() => track('hero_explore_products')}>Explore Our Products</a>
              <a className="btn ghost" href="/contact" onClick={() => track('hero_get_in_touch')}>Get in Touch</a>
            </div>
          </div>
          <div className="hero-card">
            <div className="tagl"><b>Valve Guards</b><span>SE Series</span></div>
            <Art id="i-shield" className="wide" />
            <div className="tagl"><span>For high-pressure cylinders</span><span>ISO 9001:2015</span></div>
          </div>
        </div>
      </div>

      <div className="sec"><div className="w two">
        <div>
          <span className="eyebrow">Get to know Standard Gasshield</span>
          <h2>Cylinder safety deserves thoughtful engineering.</h2>
        </div>
        <div>
          <p className="lede">Founded in 1967 by Shri Indrajeet Bhutani, Standard Engineers set a new standard for gas cylinder safety in India. Today we are the most trusted name in cylinder handling equipment, valve protection guards and gas safety accessories.</p>
          <a className="link" href="/about">Learn more</a>
          <div className="feats">
            <div className="feat"><svg className="ic"><use href="#i-award" /></svg><h3>Certified Quality</h3><p>ISO 9001:2015 and ISO 45001:2018 by TÜV NORD.</p></div>
            <div className="feat"><svg className="ic"><use href="#i-factory" /></svg><h3>Reliable Supply</h3><p>In-house manufacturing with a nationwide distribution network.</p></div>
          </div>
        </div>
      </div></div>

      <div className="sec onyx"><div className="w">
        <div className="head">
          <div><span className="eyebrow">Products &amp; systems</span><h2>The Right Equipment for the Work Ahead.</h2></div>
          <div className="nav2"><button type="button" aria-label="Previous" onClick={() => scroll(-1)}>←</button><button type="button" aria-label="Next" onClick={() => scroll(1)}>→</button></div>
        </div>
        <div className="track" ref={track1}>
          {CATEGORIES.map(([ic, h, p]) => (
            <a className="pcard" href="/products" key={h} onClick={() => track('home_card_' + h)}>
              <Art id={ic} /><h3>{h}</h3><p>{p}</p>
            </a>
          ))}
        </div>
      </div></div>

      <div className="sec"><div className="w">
        <div className="head">
          <div><span className="eyebrow">From plant to performance</span><h2>Four capabilities, one dependable partner.</h2></div>
          <a className="btn ghost" href="/about">Explore Our Story</a>
        </div>
        <div className="acc">
          {CAPABILITIES.map(([n, stage, title, p, tags, ic], i) => (
            <div key={n} className={'row' + (open === i ? ' open' : '')} onClick={() => setOpen(i)} onMouseEnter={() => window.matchMedia('(hover:hover)').matches && setOpen(i)}>
              <div className="num"><i>■</i> {n}</div>
              <div className="thumb"><Art id={ic} /></div>
              <div>
                <div className="stage">{stage}</div>
                <div className="more"><div>
                  <h3>{title}</h3><p>{p}</p>
                  <a className="link" href="/products">Explore products</a>
                  <div className="tags">{tags.map((t) => <span key={t}>{t}</span>)}</div>
                </div></div>
              </div>
            </div>
          ))}
        </div>
      </div></div>

      <div className="sec onyx"><div className="w">
        <div className="head"><div><span className="eyebrow">Key clientele</span><h2>Trusted by India’s leading gas companies.</h2></div></div>
        <div className="logos">
          {CLIENTS.map((c) => <div key={c.name}><img src={c.src} alt={c.name} loading="lazy" /></div>)}
        </div>
      </div></div>

      <div className="sec"><div className="w">
        <div className="head"><div><span className="eyebrow">Industries we support</span><h2>Different industries. One practical approach.</h2></div></div>
        <div className="inds">
          {INDUSTRIES.map(([h, p], i) => (
            <a className="ind" href="/products" key={h}><small>0{i + 1}//</small><div><h3>{h}</h3><p>{p}</p></div></a>
          ))}
        </div>
      </div></div>

      <div className="sec warm"><div className="w">
        <div className="head"><div><span className="eyebrow">Our working process</span><h2>From the first conversation to a clearer solution.</h2></div></div>
        <div className="steps">
          {STEPS.map(([s, h, p], i) => <div className="step" key={s}><small>STEP 0{i + 1} · {s.toUpperCase()}</small><h3>{h}</h3><p>{p}</p></div>)}
        </div>
      </div></div>

      <div className="sec"><div className="w">
        <div className="head"><div><span className="eyebrow">The Standard advantage</span><h2>A practical partner for demanding work.</h2></div></div>
        <div className="diff">
          {DIFFS.map(([h, p], i) => <div key={h}><small>0{i + 1}//</small><h3>{h}</h3><p>{p}</p></div>)}
        </div>
      </div></div>

      <div className="sec cta-sec"><div className="w two">
        <div>
          <span className="eyebrow">Request a brochure</span>
          <h2>Have a requirement? Let’s work through it.</h2>
          <p className="lede" style={{ marginTop: 20 }}>Share your details and the full product brochure downloads right away. Our team follows up on your cylinder handling needs.</p>
        </div>
        <BrochureForm />
      </div></div>
    </section>
  )
}
