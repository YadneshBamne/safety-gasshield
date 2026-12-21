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
