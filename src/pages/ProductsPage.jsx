import { useState } from 'react'
import Icon from '../components/Icon'
import { BROCHURE_URL, CATEGORIES, DOS, DONTS, track } from '../data'

function BrochureForm() {
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const f = e.currentTarget
    const bad = [...f.elements].some((i) => i.tagName === 'INPUT' && (!i.value.trim() || !i.checkValidity()))
    setErr(bad ? 'Please fill in all four fields with valid details.' : '')
    if (bad) return
    // Production: POST name/email/phone/company to the CRM or sheet, then start the PDF download.
    track('brochure_request', { form: 'brochure', company_provided: true })
    f.reset()
    setSent(true)
    // Start the download right away; the button below repeats it if the browser blocks this.
    const a = document.createElement('a')
    a.href = BROCHURE_URL
    a.download = 'Standard-Gasshield-Brochure.pdf'
    a.click()
  }

  if (sent) {
    return (
      <div className="ok" style={{ display: 'block' }}>
        <b>Thank you.</b> Your brochure is downloading.<br />
        <a className="btn fill" style={{ marginTop: 16 }} href={BROCHURE_URL} download="Standard-Gasshield-Brochure.pdf" onClick={() => track('brochure_download_click')}>Download Brochure (PDF)</a>
      </div>
    )
  }
  return (
    <form onSubmit={submit} noValidate>
      <input name="name" placeholder="Name *" aria-label="Name" required autoComplete="name" />
      <input name="email" type="email" placeholder="Email *" aria-label="Email" required autoComplete="email" />
      <input name="phone" type="tel" placeholder="Phone number *" aria-label="Phone number" required autoComplete="tel" />
      <input name="company" placeholder="Company name *" aria-label="Company name" required autoComplete="organization" />
      <div className="err" role="alert">{err}</div>
      <button className="btn fill" type="submit">Download Brochure</button>
    </form>
  )
}

export default function ProductsPage() {
  return (
    <section className="v on">
      <div className="sec"><div className="w">
        <h2>Products</h2>
        <p className="sub">Seven categories. Full specifications are in our brochure.</p>
        <div className="cat">
          {CATEGORIES.map(([ic, h, p]) => (
            <div className="card" key={h}><Icon id={ic} /><div><h3>{h}</h3><p>{p}</p></div></div>
          ))}
        </div>
      </div></div>
      <div className="sec alt" id="brochure"><div className="w">
        <h2>Request a Brochure</h2>
        <p className="sub">Fill in your details and the download starts right away.</p>
        <BrochureForm />
      </div></div>
      <div className="sec"><div className="w">
        <h2>Safety First: Do’s &amp; Don’ts</h2>
        <p className="sub">Treat every cylinder with respect. It is a sleeping giant.</p>
        <div className="dd">
          <div className="card do"><h3>Do’s</h3><ul>{DOS.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <div className="card dont"><h3>Don’ts</h3><ul>{DONTS.map((t) => <li key={t}>{t}</li>)}</ul></div>
        </div>
      </div></div>
    </section>
  )
}
