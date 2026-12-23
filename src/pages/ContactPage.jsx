import BrochureForm from '../components/BrochureForm'

export default function ContactPage() {
  return (
    <section className="v">
      <div className="phero"><div className="gridlines" /><div className="w">
        <span className="eyebrow">Contact</span>
        <h1>Let’s move your project forward.</h1>
        <p className="lede">Talk to our team about cylinder handling requirements, custom manufacturing and nationwide supply.</p>
      </div></div>
      <div className="sec"><div className="w two">
        <div className="contact-list">
          <div><small>Address</small><b style={{ color: '#fff', fontWeight: 500 }}>Standard Gasshield Pvt. Ltd.</b><br />13, Mahalaxmi Industrial Estate, Iyava Gaon, Taluka Sanand, Ahmedabad-382170</div>
          <div><small>Phone</small><a href="tel:+919824047764">+91 98240 47764</a><br /><a href="tel:+919824980239">+91 98249 80239</a></div>
          <div><small>Email</small><a href="mailto:sales@standardgasshield.com">sales@standardgasshield.com</a><br /><a href="mailto:safetyguards@gmail.com">safetyguards@gmail.com</a></div>
        </div>
        <div>
          <h2 style={{ marginBottom: 28 }}>Request a brochure.</h2>
          <BrochureForm />
        </div>
      </div></div>
    </section>
  )
}
