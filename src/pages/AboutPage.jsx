import { DIFFS, track } from '../data'

export default function AboutPage() {
  return (
    <section className="v">
      <div className="phero"><div className="gridlines" /><div className="w">
        <span className="eyebrow">About us</span>
        <h1>Built on safety since 1967.</h1>
        <p className="lede">The people and principles behind India’s leading cylinder handling equipment supplier.</p>
      </div></div>
      <div className="sec"><div className="w two">
        <div>
          <h2>Pioneers of valve guards and caps.</h2>
        </div>
        <div>
          <p className="lede">Founded by Shri Indrajeet Bhutani in 1967, Standard Engineers pioneered the development and manufacture of Valve Guards, Caps and other cylinder handling equipment and accessories.</p>
          <p className="lede">Today, as Standard Gasshield Pvt. Ltd., we are India’s leading supplier, under the leadership of Mr. Rajan Bhutani and Mr. Devanshu Bhutani.</p>
          <a className="link" href="/legacy" onClick={() => track('about_to_legacy')}>Read our legacy</a>
        </div>
      </div></div>
      <div className="sec onyx"><div className="w">
        <div className="cards">
          <div className="cardx"><span className="eyebrow">Vision</span><h3>A safer, more secure world.</h3><p>Empowering a safer world through incremental safety measures, creating a safer and more secure global community.</p></div>
          <div className="cardx"><span className="eyebrow">Mission</span><h3>Secure handling of high-pressure cylinders.</h3><p>Guided by our commitment to cylinder handling safety, we deliver innovative solutions that ensure the secure management of high-pressure gas cylinders.</p></div>
        </div>
      </div></div>
      <div className="sec"><div className="w">
        <div className="head"><div><span className="eyebrow">Why choose us</span><h2>What you can rely on.</h2></div></div>
        <div className="diff">{DIFFS.map(([h, p], i) => <div key={h}><small>0{i + 1}//</small><h3>{h}</h3><p>{p}</p></div>)}</div>
      </div></div>
    </section>
  )
}
