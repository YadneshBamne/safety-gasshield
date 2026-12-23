export default function Footer() {
  return (
    <footer>
      <div className="w">
        <div className="fgrid">
          <div className="fbrand">
            <a className="brand" href="/"><img src="/logo-mark.png" alt="" /><span>Standard Gasshield</span></a>
            <p>Ensuring Safety. Engineering Trust. Cylinder handling equipment and gas safety solutions since 1967.</p>
            <div className="fcert"><span>ISO 9001:2015</span><span>ISO 45001:2018</span><span>TÜV NORD</span></div>
          </div>
          <div>
            <h4>Pages</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/legacy">Our Legacy</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4>Products</h4>
            <ul>
              <li><a href="/products">Valve Protection Guards</a></li>
              <li><a href="/products">Dome Type Caps</a></li>
              <li><a href="/products">Cylinder Trolleys</a></li>
              <li><a href="/brochure">Request a Brochure</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>13, Mahalaxmi Industrial Estate, Iyava Gaon, Taluka Sanand, Ahmedabad-382170</li>
              <li><a href="tel:+919824047764">+91 98240 47764</a><br /><a href="tel:+919824980239">+91 98249 80239</a></li>
              <li><a href="mailto:sales@standardgasshield.com">sales@standardgasshield.com</a></li>
            </ul>
          </div>
        </div>
        <div className="fbig" aria-hidden="true">Standard Gasshield</div>
        <div className="fbot"><span>© 2026 Standard Gasshield Pvt. Ltd. All rights reserved.</span><span>www.standardgasshield.com</span></div>
      </div>
    </footer>
  )
}
