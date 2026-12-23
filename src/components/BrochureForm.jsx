import { useState } from 'react'
import Btn from './Btn'
import { BROCHURE_URL, track } from '../data'

const FIELDS = [
  ['name', 'Full name', 'text', 'name'],
  ['email', 'Work email', 'email', 'email'],
  ['phone', 'Phone number', 'tel', 'tel'],
  ['company', 'Company', 'text', 'organization'],
]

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
        <p>If it did not start, use the button below.</p>
        <Btn href={BROCHURE_URL} onClick={() => track('brochure_download_click')}>Download Brochure (PDF)</Btn>
      </div>
    )
  }
  return (
    <div className="fcard">
      <form className="form" onSubmit={submit} noValidate>
        {FIELDS.map(([n, label, type, ac]) => (
          <div className="field" key={n}>
            <label htmlFor={`f-${n}`}>{label}</label>
            <input id={`f-${n}`} name={n} type={type} autoComplete={ac} required />
          </div>
        ))}
        <div className="err" role="alert">{err}</div>
        <Btn type="submit">Download Brochure</Btn>
        <p className="fine">By submitting, you agree to be contacted about your enquiry.</p>
      </form>
    </div>
  )
}
