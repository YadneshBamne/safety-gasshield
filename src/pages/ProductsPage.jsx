import Art from '../components/Art'
import Cta from '../components/Cta'
import PageHero from '../components/PageHero'
import Split from '../components/Split'
import { CATEGORIES, DOS, DONTS } from '../data'

export default function ProductsPage() {
  return (
    <>
      <PageHero label="Products" title="Seven Categories of Cylinder Safety.">Full specifications are in our brochure.</PageHero>
      <section className="sec"><div className="gap"><div className="w">
        <div className="pgrid">
          {CATEGORIES.map(([ic, h, p]) => (
            <div className="eq" key={h}><div className="img"><Art id={ic} /></div><div className="txt"><h3>{h}</h3><p>{p}</p></div></div>
          ))}
        </div>
      </div></div></section>
      <Cta id="brochure" />
      <section className="sec"><div className="gap"><div className="w"><div className="wrap">
        <div className="shead"><div className="tw"><Split className="lg" text="Safety First: Do’s & Don’ts" /><div className="label">Treat every cylinder with respect</div></div></div>
        <div className="dd">
          <div className="dcard do"><h3>Do’s</h3><ul>{DOS.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <div className="dcard dont"><h3>Don’ts</h3><ul>{DONTS.map((t) => <li key={t}>{t}</li>)}</ul></div>
        </div>
      </div></div></div></section>
    </>
  )
}
