import Icon from '../components/Icon'
import BrochureForm from '../components/BrochureForm'
import { CATEGORIES, DOS, DONTS } from '../data'

export default function ProductsPage() {
  return (
    <section className="v">
      <div className="phero"><div className="gridlines" /><div className="w">
        <span className="eyebrow">Products</span>
        <h1>Seven categories of cylinder safety.</h1>
        <p className="lede">Full specifications are in our brochure.</p>
      </div></div>
      <div className="sec"><div className="w">
        <div className="cards">
          {CATEGORIES.map(([ic, h, p]) => <div className="cardx" key={h}><Icon id={ic} /><h3>{h}</h3><p>{p}</p></div>)}
        </div>
      </div></div>
      <div className="sec cta-sec" id="brochure"><div className="w two">
        <div>
          <span className="eyebrow">Brochure</span>
          <h2>Request a brochure.</h2>
          <p className="lede" style={{ marginTop: 20 }}>Fill in your details and the download starts right away.</p>
        </div>
        <BrochureForm />
      </div></div>
      <div className="sec"><div className="w">
        <div className="head"><div><span className="eyebrow">Safety first</span><h2>Do’s &amp; Don’ts.</h2><p className="lede">Treat every cylinder with respect. It is a sleeping giant.</p></div></div>
        <div className="dd">
          <div className="cardx do"><h3>Do’s</h3><ul>{DOS.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <div className="cardx dont"><h3>Don’ts</h3><ul>{DONTS.map((t) => <li key={t}>{t}</li>)}</ul></div>
        </div>
      </div></div>
    </section>
  )
}
