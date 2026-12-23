import { useState } from 'react'
import { BROCHURE_URL, track } from '../data'

export default function BrochureForm() {
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const f = e.currentTarget
    const bad = [...f.elements].some((i) => i.tagName === 'INPUT' && (!i.value.trim() || !i.checkValidity()))
    setErr(bad ? 'Please fill in all four fields with valid details.' : '')
    if (bad) return
    // Production: POST name/email/phone/company to the CRM or sheet.
    track('brochure_request', { form: 'brochure', company_provided: true })
    f.reset()
    setSent(true)
    const a = document.createElement('a')
    a.href = BROCHURE_URL
    a.download = 'Standard-Gasshield-Brochure.pdf'
    a.click()
  }

  if (sent) {
    return (
      <div className="ok">
        <b>Thank you. Your brochure is downloading.</b>
        If it did not start, use the button below.
        <br />
        <a className="btn" href={BROCHURE_URL} download="Standard-Gasshield-Brochure.pdf" onClick={() => track('brochure_download_click')}>Download Brochure (PDF)</a>
      </div>
    )
  }
  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="pair">
        <input name="name" placeholder="Full name" aria-label="Full name" required autoComplete="name" />
        <input name="email" type="email" placeholder="Work email" aria-label="Work email" required autoComplete="email" />
      </div>
      <div className="pair">
        <input name="phone" type="tel" placeholder="Phone number" aria-label="Phone number" required autoComplete="tel" />
        <input name="company" placeholder="Company" aria-label="Company" required autoComplete="organization" />
      </div>
      <div className="err" role="alert">{err}</div>
      <button className="btn" type="submit">Download Brochure</button>
      <p className="fine">By submitting, you agree to be contacted about your enquiry.</p>
    </form>
  )
}
