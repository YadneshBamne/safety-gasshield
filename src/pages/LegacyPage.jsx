import Cta from '../components/Cta'
import PageHero from '../components/PageHero'
import Split from '../components/Split'
import { TIMELINE } from '../data'

export default function LegacyPage() {
  return (
    <>
      <PageHero label="Our legacy" title="Service of the Nation, Since 1967." />
      <section className="sec"><div className="gap"><div className="w"><div className="wrap">
        <div className="about-top">
          <div className="label">In honour of</div>
          <div className="about-content">
            <Split text="Shri Indrajeet Bhutani." />
            <div className="about-txt">
              <p className="strong">Pioneering protection when it was hard to find.</p>
              <p>Shri I.G. Bhutani founded Standard Engineers in Ahmedabad in 1967, pioneering Valve Guards and Caps at a time when such protection was hard to find. His legacy lives in every product that leaves our factory floor.</p>
            </div>
          </div>
        </div>
        <div className="big-photo"><img src="/shri-indrajeet-bhutani.jpg" alt="Shri Indrajeet Bhutani, founder of Standard Engineers" /></div>
      </div></div></div></section>
      <section className="sec onyx"><div className="gap"><div className="w"><div className="wrap">
        <div className="shead"><div className="tw"><Split className="lg" text="Timeline of Legacy" /><div className="label">Years to be confirmed</div></div></div>
        <div className="tl">
          {TIMELINE.map(([y, h, p]) => <div className="tli" key={h}><div className="y cat">{y}</div><div><h3>{h}</h3><p>{p}</p></div></div>)}
        </div>
      </div></div></div></section>
      <Cta />
    </>
  )
}
