import { track } from '../data'

export default function AboutPage() {
  return (
    <section className="v on">
      <div className="sec"><div className="w split">
        <div>
          <h2>About Us</h2>
          <p>Founded by Shri Indrajeet Bhutani in 1967, Standard Engineers pioneered the development and manufacture of Valve Guards, Caps and other cylinder handling equipment and accessories.</p>
          <p>Today, as Standard Gasshield Pvt. Ltd., we are India’s leading supplier, under the leadership of Mr. Rajan Bhutani and Mr. Devanshu Bhutani.</p>
          <h3>Why choose us</h3>
          <p style={{ color: 'var(--mut)' }}>Reliable supply with consistent quality · Strict adherence to safety standards · Customised solutions for specific industry needs · Strong distribution network for timely delivery</p>
          <a className="btn" href="#legacy" onClick={() => track('about_to_legacy')}>Read our legacy →</a>
        </div>
        <div className="photo">Factory or team photo</div>
      </div></div>
      <div className="sec alt"><div className="w grid">
        <div className="card"><h3>Vision</h3><p>Empowering a safer world through incremental safety measures, creating a safer and more secure global community.</p></div>
        <div className="card"><h3>Mission</h3><p>Guided by our commitment to cylinder handling safety, we deliver innovative solutions that ensure the secure management of high-pressure gas cylinders.</p></div>
      </div></div>
    </section>
  )
}
