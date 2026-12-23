import BrochureForm from './BrochureForm'
import Split from './Split'

export default function Cta({ id }) {
  return (
    <section className="sec cta" id={id}>
      <div className="cta-bg" />
      <div className="gap"><div className="w">
        <div className="contact-wrap">
          <div className="contact-content">
            <div className="label">Request a brochure</div>
            <Split text="Have a Requirement? Let’s Work Through It." />
            <p className="p18">Share your details and the full product brochure downloads right away. Our team follows up on your cylinder handling needs.</p>
          </div>
          <BrochureForm />
        </div>
      </div></div>
    </section>
  )
}
