import { TIMELINE } from '../data'

export default function LegacyPage() {
  return (
    <section className="v on">
      <div className="sec"><div className="w split">
        <div className="photo has-img"><img src="/shri-indrajeet-bhutani.jpg" alt="Shri Indrajeet Bhutani, founder of Standard Engineers" /></div>
        <div>
          <h2>In Honour of Shri Indrajeet Bhutani</h2>
          <p style={{ fontStyle: 'italic', color: 'var(--red)' }}>Service of the nation, since 1967.</p>
          <p>Shri I.G. Bhutani founded Standard Engineers in Ahmedabad in 1967, pioneering Valve Guards and Caps at a time when such protection was hard to find. His legacy lives in every product that leaves our factory floor.</p>
        </div>
      </div></div>
      <div className="sec alt"><div className="w">
        <h2>Timeline of Legacy</h2>
        <p className="sub">Years to be confirmed by management. Each entry also needs a photo where possible.</p>
        <div className="tl">
          {TIMELINE.map(([y, h, p]) => <div key={h}><b>{y}</b><h3>{h}</h3><p>{p}</p></div>)}
        </div>
      </div></div>
    </section>
  )
}
