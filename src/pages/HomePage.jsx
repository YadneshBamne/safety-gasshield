import { useRef, useState } from 'react'
import Art from '../components/Art'
import Btn from '../components/Btn'
import Cta from '../components/Cta'
import Split from '../components/Split'
import { useScrollProgress } from '../hooks'
import { CAPABILITIES, CATEGORIES, CLIENTS, DIFFS, INDUSTRIES, STEPS, track } from '../data'

const Chev = ({ flip }) => (
  <svg viewBox="0 0 24 24" style={flip ? { transform: 'scaleX(-1)' } : null}><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
)

function Industries() {
  const ref = useRef(null)
  const [on, setOn] = useState(0)
  useScrollProgress(ref, (p) => {
    const i = Math.min(INDUSTRIES.length - 1, Math.floor(p * INDUSTRIES.length))
    setOn((c) => (c === i ? c : i))
  })
  return (
    <section className="sec"><div className="gap bot" style={{ paddingTop: 140 }}><div className="w">
      <div className="ind-top">
        <div className="shead" style={{ display: 'block' }}><div className="tw">
          <Split className="lg" text="Different Industries. One Practical Approach." />
          <div className="label">Industries we support</div>
        </div></div>
        <Art id="i-factory" />
      </div>
      <div className="ind-wrap" ref={ref}>
        <div className="ind-sticky">
          <div className="ind-img">{INDUSTRIES.map(([n, , ic], i) => <Art key={n} id={ic} className={i === on ? 'on' : ''} />)}</div>
          <div className="ind-info">
            <p className="p18">Every industry has its own workflows, operating conditions and cylinder handling demands. We help you find equipment that fits the way you work.</p>
            <div className="ind-list">
              {INDUSTRIES.map(([n, d], i) => (
                <div key={n} className={'ind-item' + (i === on ? ' on' : '')} onMouseEnter={() => setOn(i)}>
                  <div className="t">{n}</div>
                  <div className="d"><p>{d}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div></div></section>
  )
}

function Process() {
  const ref = useRef(null)
  const [on, setOn] = useState(0)
  useScrollProgress(ref, (p) => {
    const i = Math.min(STEPS.length - 1, Math.floor(p * STEPS.length))
    setOn((c) => (c === i ? c : i))
  })
  return (
    <section className="proc">
      <div className="proc-bg" />
      <div className="gap top" style={{ paddingTop: 140, position: 'relative' }}><div className="wrap">
        <div className="w"><div className="split-head">
          <div className="label" style={{ alignSelf: 'start', paddingTop: 12 }}>Our working process</div>
          <Split className="lg" text="From the First Conversation to a Clearer Solution." />
        </div></div>
        <div className="proc-scroll" ref={ref}>
          <div className="proc-sticky">
            <div className="tabs">
              {STEPS.map(([s], i) => (
                <div key={s} className={'tab' + (i === on ? ' on' : '')} onClick={() => setOn(i)}>
                  <span className="cat">Step 0{i + 1}</span><span className="n">{s}</span>
                </div>
              ))}
            </div>
            <div className="panes">
              {STEPS.map(([s, h, p, tags], i) => (
                <div key={s} className={'pane' + (i === on ? ' on' : '')}>
                  <div className="pnum">0{i + 1}</div>
                  <div className="pcont">
                    <div className="pimg"><Art id={['i-gas', 'i-tool', 'i-factory', 'i-globe'][i]} /></div>
                    <div className="pinfo">
                      <div className="ptxt"><h3>{h}</h3><p>{p}</p></div>
                      <div className="tags">{tags.map((t) => <span key={t}>{t}</span>)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div></div>
    </section>
  )
}

export default function HomePage() {
  const slider = useRef(null)
  const pin = useRef(null)
  const go = (d) => slider.current?.scrollBy({ left: d * 597, behavior: 'smooth' })
  useScrollProgress(pin, (p, el) => el.firstElementChild.style.setProperty('--p', (Math.min(1, p * 1.25)).toFixed(3)))

  return (
    <>
      <div className="hero-area">
        <div className="hero-bg" />
        <div className="hero-art"><svg><use href="#i-gas" /></svg></div>
        <div className="hero-overlay" />
        <div className="hero-lines"><div className="w"><div className="col"><i /><i /><i /><i /><i /></div></div></div>
        <div className="hero"><div className="w"><div className="hero-left">
          <Split as="h1" immediate text="Ensuring Safety. Engineering Trust. Since 1967." />
          <div className="hero-content">
            <p className="p18">India’s leading supplier of cylinder handling equipment and gas safety solutions, trusted by industries across the nation for over five decades.</p>
            <div className="hero-btns">
              <Btn href="/brochure" onClick={() => track('hero_brochure')}>Request a Brochure</Btn>
              <Btn ghost href="/products" onClick={() => track('hero_explore_products')}>Explore</Btn>
            </div>
          </div>
          <div className="hero-card">
            <div className="lab"><span style={{ color: '#fff', fontSize: 16 }}>Valve Guards</span><span>For high-pressure cylinders</span></div>
            <div className="imgw"><i className="dot a" /><i className="dot b" /><i className="dot c" /><i className="dot d" /><Art id="i-shield" /></div>
          </div>
        </div></div></div>
      </div>

      <section className="sec"><div className="gap"><div className="w"><div className="wrap">
        <div className="about-top">
          <div className="label">Get to know Standard Gasshield</div>
          <div className="about-content">
            <Split text="Cylinder Safety Deserves Thoughtful Engineering." />
            <div className="about-txt">
              <p className="strong">Smart handling equipment is essential for safe, dependable gas operations.</p>
              <p>Founded in 1967 by Shri Indrajeet Bhutani, Standard Engineers set a new standard for gas cylinder safety in India. Today we are the most trusted name in valve protection guards, caps and cylinder handling equipment.</p>
            </div>
          </div>
        </div>
        <div className="about-bottom reveal">
          <div className="about-left">
            <div className="about-small"><Art id="i-dome" /></div>
            <Btn href="/about">Learn More</Btn>
          </div>
          <div className="about-large">
            <img src="/shri-indrajeet-bhutani.jpg" alt="Shri Indrajeet Bhutani, founder of Standard Engineers" />
            <div className="about-panel">
              <p className="p18" style={{ color: '#fff' }}>Practical expertise and dependable supply for the equipment that keeps your cylinders safe.</p>
              <div className="it"><h3>Certified Quality</h3><p>ISO 9001:2015 and ISO 45001:2018, independently certified by TÜV NORD.</p></div>
              <div className="it"><h3>Reliable Supply</h3><p>In-house manufacturing and a nationwide distribution network.</p></div>
            </div>
            <div className="about-strip" />
          </div>
        </div>
      </div></div></div></section>

      <section className="sec onyx"><div className="gap"><div className="w"><div className="wrap">
        <div className="shead">
          <div className="tw"><Split className="lg" text="The Right Equipment for the Work Ahead." /><div className="label">Products &amp; systems</div></div>
          <div className="arrows"><button type="button" aria-label="Previous" onClick={() => go(-1)}><Chev flip /></button><button type="button" aria-label="Next" onClick={() => go(1)}><Chev /></button></div>
        </div>
        <div className="slider" ref={slider}>
          {CATEGORIES.map(([ic, h, p]) => (
            <a className="eq" href="/products" key={h} onClick={() => track('home_card_' + h)}>
              <div className="img"><Art id={ic} /></div>
              <div className="txt"><h3>{h}</h3><p>{p}</p></div>
            </a>
          ))}
        </div>
      </div></div></div></section>

      <section className="sec"><div className="gap" style={{ paddingBottom: 0 }}><div className="wrap">
        <div className="w"><div className="shead">
          <div className="tw"><Split className="lg" text="Four Capabilities, One Dependable Partner." /><div className="label">From plant to performance</div></div>
          <Btn href="/products">Explore All Products</Btn>
        </div></div>
        <div className="slist">
          {CAPABILITIES.map(([n, stage, title, p, tags, ic], i) => (
            <div className="sitem" style={{ '--i': i }} key={n}>
              <div className="sin">
                <div className="snum"><span className="cat">{n}</span></div>
                <div className="simg"><Art id={ic} /></div>
                <div className="scont">
                  <div className="sttop">
                    <div className="cat brand-txt">{stage}</div>
                    <div className="sttl"><h3>{title}</h3><p>{p}</p></div>
                    <a className="lnk" href="/products">Explore Products <svg viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></a>
                  </div>
                  <div className="tags">{tags.map((t) => <span key={t}>{t}</span>)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div></div></section>

      <section className="pin" ref={pin}>
        <div className="pin-stage">
          <div className="pin-img"><img src="/shri-indrajeet-bhutani.jpg" alt="" /></div>
          <div className="pin-tag"><span>Our Legacy</span></div>
          <div className="pin-text">
            <div className="tw"><div className="label">Since 1967</div><h2 className="md">Service of the Nation, Built One Cylinder at a Time.</h2></div>
            <Btn href="/legacy">Read Our Legacy</Btn>
          </div>
        </div>
      </section>

      <section className="sec"><div className="gap"><div className="w"><div className="wrap">
        <div className="shead"><div className="tw"><Split className="lg" text="Trusted by India’s Leading Gas Companies." /><div className="label">Key clientele</div></div></div>
        <div className="lgrid">
          {CLIENTS.map((c) => <div className="lcell" key={c.name}><img src={c.src} alt={c.name} loading="lazy" /></div>)}
          <div className="lcell txt">And many more across India</div>
        </div>
      </div></div></div></section>

      <Industries />
      <Process />

      <section className="sec"><div className="gap"><div className="w"><div className="wrap">
        <div className="center-head">
          <div className="tw"><div className="label">The Standard advantage</div><Split className="lg" text="A Practical Partner for Demanding Work" /></div>
          <p className="p18">Good safety decisions start with clear requirements, considered recommendations and dependable supply.</p>
        </div>
        <div className="dgrid">
          {DIFFS.map(([h, p, ic], i) => (
            <div className="dcard" key={h}>
              <div className="dtop"><span className="cat">0{i + 1}//</span><div className="ico"><svg><use href={`#${ic}`} /></svg></div></div>
              <div className="dtext"><h3>{h}</h3><p>{p}</p></div>
            </div>
          ))}
        </div>
      </div></div></div></section>

      <section className="sec onyx"><div className="gap"><div className="w"><div className="wrap">
        <div className="shead">
          <div className="tw"><Split className="lg" text="Safety First: Useful Guidance for Every Operation." /><div className="label">Safety guidance</div></div>
          <Btn href="/products">Read the Guide</Btn>
        </div>
        <div className="blog">
          <a className="bcard" href="/products"><Art id="i-shield" /><div className="bmeta"><span>Safety guide</span><span>Do’s</span></div><h3>Handling Gas Cylinders the Right Way</h3></a>
          <a className="bcard" href="/products"><Art id="i-plus" /><div className="bmeta"><span>Safety guide</span><span>Don’ts</span></div><h3>Common Mistakes That Put Cylinders at Risk</h3></a>
        </div>
      </div></div></div></section>

      <Cta />
    </>
  )
}
