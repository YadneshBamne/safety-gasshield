import { TIMELINE } from '../data'

export default function LegacyPage() {
  return (
    <section className="v">
      <div className="phero"><div className="gridlines" /><div className="w">
        <span className="eyebrow">Our legacy</span>
        <h1>Service of the nation, since 1967.</h1>
      </div></div>
      <div className="sec"><div className="w two">
        <div className="photo"><img src="/shri-indrajeet-bhutani.jpg" alt="Shri Indrajeet Bhutani, founder of Standard Engineers" /></div>
        <div>
          <h2>In honour of Shri Indrajeet Bhutani.</h2>
          <p className="lede" style={{ marginTop: 24 }}>Shri I.G. Bhutani founded Standard Engineers in Ahmedabad in 1967, pioneering Valve Guards and Caps at a time when such protection was hard to find. His legacy lives in every product that leaves our factory floor.</p>
        </div>
      </div></div>
      <div className="sec onyx"><div className="w">
        <div className="head"><div><span className="eyebrow">Timeline</span><h2>Timeline of legacy.</h2><p className="lede">Years to be confirmed by management.</p></div></div>
        <div className="tl">{TIMELINE.map(([y, h, p]) => <div key={h}><b>{y}</b><h3>{h}</h3><p>{p}</p></div>)}</div>
      </div></div>
    </section>
  )
}
