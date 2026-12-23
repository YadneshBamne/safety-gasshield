import Cta from '../components/Cta'
import PageHero from '../components/PageHero'
import Split from '../components/Split'
import { DIFFS } from '../data'

export default function AboutPage() {
  return (
    <>
      <PageHero label="About us" title="Built on Safety Since 1967.">The people and principles behind India’s leading cylinder handling equipment supplier.</PageHero>
      <section className="sec"><div className="gap"><div className="w"><div className="wrap">
        <div className="about-top">
          <div className="label">Our story</div>
          <div className="about-content">
            <Split text="Pioneers of Valve Guards and Caps." />
            <div className="about-txt">
              <p className="strong">Today, as Standard Gasshield Pvt. Ltd., we are India’s leading supplier.</p>
              <p>Founded by Shri Indrajeet Bhutani in 1967, Standard Engineers pioneered the development and manufacture of Valve Guards, Caps and other cylinder handling equipment and accessories. We continue under the leadership of Mr. Rajan Bhutani and Mr. Devanshu Bhutani.</p>
            </div>
          </div>
        </div>
        <div className="dd">
          <div className="dcard"><div className="label">Vision</div><div className="dtext"><h3>A safer, more secure world</h3><p>Empowering a safer world through incremental safety measures, creating a safer and more secure global community.</p></div></div>
          <div className="dcard"><div className="label">Mission</div><div className="dtext"><h3>Secure handling of high-pressure cylinders</h3><p>Guided by our commitment to cylinder handling safety, we deliver innovative solutions that ensure the secure management of high-pressure gas cylinders.</p></div></div>
        </div>
      </div></div></div></section>
      <section className="sec onyx"><div className="gap"><div className="w"><div className="wrap">
        <div className="center-head"><div className="tw"><div className="label">Why choose us</div><Split className="lg" text="What You Can Rely On" /></div></div>
        <div className="dgrid">
          {DIFFS.map(([h, p, ic], i) => (
            <div className="dcard" key={h}>
              <div className="dtop"><span className="cat">0{i + 1}//</span><div className="ico"><svg><use href={`#${ic}`} /></svg></div></div>
              <div className="dtext"><h3>{h}</h3><p>{p}</p></div>
            </div>
          ))}
        </div>
      </div></div></div></section>
      <Cta />
    </>
  )
}
