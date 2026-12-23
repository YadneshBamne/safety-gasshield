import BrochureForm from '../components/BrochureForm'
import PageHero from '../components/PageHero'

export default function ContactPage() {
  return (
    <>
      <PageHero label="Contact" title="Let’s Move Your Project Forward.">Talk to our team about cylinder handling requirements, custom manufacturing and nationwide supply.</PageHero>
      <section className="sec"><div className="gap"><div className="w">
        <div className="contact-wrap" style={{ alignItems: 'start' }}>
          <div className="clist">
            <div><span className="cat">Address</span><p className="p18"><b style={{ color: '#fff', fontWeight: 500 }}>Standard Gasshield Pvt. Ltd.</b><br />13, Mahalaxmi Industrial Estate, Iyava Gaon, Taluka Sanand, Ahmedabad-382170</p></div>
            <div><span className="cat">Phone</span><p className="p18"><a href="tel:+919824047764">+91 98240 47764</a><br /><a href="tel:+919824980239">+91 98249 80239</a></p></div>
            <div><span className="cat">Email</span><p className="p18"><a href="mailto:sales@standardgasshield.com">sales@standardgasshield.com</a><br /><a href="mailto:safetyguards@gmail.com">safetyguards@gmail.com</a></p></div>
          </div>
          <BrochureForm />
        </div>
      </div></div></section>
    </>
  )
}
