export const VIEWS = ['home', 'about', 'legacy', 'products', 'contact']
export const NAV = [
  ['home', 'Home'],
  ['about', 'About Us'],
  ['legacy', 'Our Legacy'],
  ['products', 'Products'],
]

// Analytics hook: pushes to GTM's dataLayer when present, otherwise no-op.
export function track(event, params = {}) {
  try {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event, ...params })
  } catch (e) { /* ignore */ }
}

export const HOME_CARDS = [
  ['i-shield', 'home_card_vpg', 'Valve Protection Guards', 'Our signature SE Series guards for high-pressure cylinders, in Parallel and Conical types.'],
  ['i-dome', 'home_card_dome', 'Dome Type Caps', 'Full valve-enclosure caps for all cylinder types, ID 80–125 mm.'],
  ['i-cart', 'home_card_trolley', 'Cylinder Handling & Trolleys', 'Powder-coated single and double trolleys for safe, stable cylinder movement.'],
  ['i-stack', 'home_card_pallets', 'Pallets, Skids & Value Addition', 'Custom pallets and skids, plus valves, regulators, hoses and pig tails.'],
]

export const CATEGORIES = [
  ['i-shield', 'Valve Protection Guards', 'SE Parallel, Conical, DA, Hydrogen, Fire and Refrigerant guards for every valve type.'],
  ['i-dome', 'Dome Type Caps', 'SE Dome caps for all cylinder types, thread W80 11 TPI.'],
  ['i-cart', 'Cylinder Trolleys', 'Powder-coated single and double cylinder trolleys.'],
  ['i-stack', 'Pallets & Skids', 'Made to order, including hydrogen cylinder skids.'],
  ['i-tool', 'Accessories', 'Valve spindles, spindle keys, forged neck rings, testing rings and cylinder valves.'],
  ['i-plus', 'Value Addition Products', 'Thermal relief valves, cryogenic hoses and globe valves, regulators, pig tails, liquid cylinders.'],
  ['i-gas', 'Comprehensive Gas Solutions', 'Industrial, refrigerant, specialty and mixed gases, fire safety and cylinder testing.'],
]

export const DOS = ['No smoking near gas cylinders', 'Use a proper cylinder trolley', 'Train personnel who handle cylinders', 'Store upright and strapped', 'Follow IS / BIS-approved handling', 'Always use valve guards or caps']
export const DONTS = ['Never use a leaking cylinder', 'Never roll or drop cylinders', 'Keep flammables away', 'Never operate valves with oily hands', 'Never lift a cylinder by its valve', 'Never use wrong fittings']

export const TIMELINE = [
  ['1967', 'The Beginning', 'Standard Engineers founded in Ahmedabad.'],
  ['YEAR TBC', 'The Growth Years', 'SE brand range expands across cylinder types.'],
  ['YEAR TBC', 'ISO 9001:2015, TÜV NORD', 'Quality certification received.'],
  ['YEAR TBC', 'ISO 45001:2018, TÜV NORD', 'Occupational health and safety certification.'],
  ['YEAR TBC', 'Standard Gasshield Pvt. Ltd.', 'Same promise, new identity: a stronger shield.'],
]

export const BROCHURE_URL = '/Standard-Gasshield-Brochure.pdf'

export const CLIENTS = [
  'Bhoruka SOL Group', 'Air Liquide', 'Advanced Welding', 'EKC', 'Mysore Ammonia', 'Madhuraj Industrial Gases',
  'Airlife Gases', 'Peenya Industrial Gases', 'INOX Air Products', 'Linde', 'SICGIL',
].map((name, i) => ({ name, src: `/clients/${String(i + 1).padStart(2, '0')}.png` }))

export const CAPABILITIES = [
  ['01//', 'Fabrication stage', 'CNC Turning', 'Precision-turned components that hold dimensions across every batch of guards and caps.', ['Valve guards', 'Dome caps', 'Spindles & rings'], 'i-tool'],
  ['02//', 'Assembly stage', 'MIG Welding & Automation', 'Welded trolleys, pallets and skids built to specification, with automation for consistent joints.', ['Trolleys', 'Pallets & skids', 'Hydrogen cylinder skids'], 'i-cart'],
  ['03//', 'Finishing stage', 'Powder Coating', 'Durable powder-coated finishes that protect equipment through handling, storage and transit.', ['Color-coded finishes', 'Corrosion resistance'], 'i-dome'],
  ['04//', 'Quality stage', 'Certified Quality', 'ISO 9001:2015 and ISO 45001:2018, independently certified by TÜV NORD.', ['ISO 9001:2015', 'ISO 45001:2018', 'TÜV NORD'], 'i-shield'],
]

export const INDUSTRIES = [
  ['Industrial Gases', 'Guards, caps and handling equipment for gas producers and fillers who move high-pressure cylinders every day.', 'i-gas'],
  ['Refrigerant & Specialty', 'Protection for refrigerant, specialty and mixed gas cylinders across plants and distribution.', 'i-plus'],
  ['Fire Safety', 'Valve protection and handling equipment for fire safety cylinders.', 'i-shield'],
  ['Cylinder Testing', 'Testing rings, valves and accessories used in cylinder testing plants.', 'i-tool'],
]

export const STEPS = [
  ['Enquire', 'Tell us what you need', 'Share your cylinder type, quantity and application. Our team responds with the right product range.', ['Cylinder type', 'Quantity', 'Application']],
  ['Specify', 'Confirm the specification', 'We match sizes, threads and finishes, including custom dimensions where needed.', ['Sizes & threads', 'Finishes', 'Custom dimensions']],
  ['Manufacture', 'Built in our own plant', 'Turned, welded and powder-coated at our Sanand, Ahmedabad facility.', ['CNC turning', 'MIG welding', 'Powder coating']],
  ['Deliver', 'Supplied across India', 'A strong distribution network keeps supply on time for plants and distributors.', ['Nationwide supply', 'Timely delivery']],
]

export const DIFFS = [
  ['Quality you can count on', 'Every product is made in-house, so quality, dimensions and finish stay consistent.', 'i-factory'],
  ['Safety is our language', 'Designed to BIS and international safety standards, with guidance on safe cylinder handling.', 'i-shield'],
  ['A legacy of trust', 'Over five decades of unbroken service to the Indian gas industry.', 'i-stack'],
  ['Certified excellence', 'ISO 9001:2015 and ISO 45001:2018, independently verified by TÜV NORD.', 'i-award'],
  ['Customised solutions', 'Custom skids, pallets and non-standard guard dimensions, made to your specification.', 'i-tool'],
  ['Nationwide reach', 'A strong distribution network for timely delivery to gas companies and distributors.', 'i-globe'],
]

export const MENU = [['home', 'Home'], ['about', 'About Us'], ['legacy', 'Our Legacy'], ['products', 'Products'], ['contact', 'Contact Us']]
