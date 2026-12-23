export default function Footer() {
  return (
    <footer>
      <div className="w"><div className="fwrap">
        <div className="ftop">
          <div className="fbrand">
            <a className="logo" href="/"><img src="/logo-mark.png" alt="" /><span>Standard Gasshield</span></a>
            <p>Standard Gasshield brings cylinder handling expertise, in-house manufacturing and dependable supply together to help gas industry operations stay safe.</p>
          </div>
          <div className="flinks">
            <div className="fcol">
              <div className="label">Pages</div>
              <ul><li><a href="/">Home</a></li><li><a href="/about">About Us</a></li><li><a href="/legacy">Our Legacy</a></li><li><a href="/products">Products</a></li><li><a href="/contact">Contact Us</a></li></ul>
            </div>
            <div className="fcol">
              <div className="label">Products</div>
              <ul><li><a href="/products">Valve Guards</a></li><li><a href="/products">Dome Type Caps</a></li><li><a href="/products">Trolleys</a></li><li><a href="/brochure">Brochure</a></li></ul>
            </div>
            <div className="fcol">
              <div className="label">Contact</div>
              <div className="fcont">
                <div><span className="cat">Email</span><a href="mailto:sales@standardgasshield.com">sales@standardgasshield.com</a></div>
                <div><span className="cat">Phone</span><a href="tel:+919824047764">+91 98240 47764</a></div>
              </div>
            </div>
          </div>
        </div>
        <div className="fbottom">
          <div className="fword" aria-hidden="true">Standard Gasshield</div>
          <div className="fb"><p>© Standard Gasshield Pvt. Ltd. All rights reserved.</p><div><span>ISO 9001:2015</span><span>ISO 45001:2018</span><span>TÜV NORD</span></div></div>
        </div>
      </div></div>
    </footer>
  )
}
