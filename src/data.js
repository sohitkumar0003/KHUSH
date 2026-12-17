// Product data taken from khushpehno.com (prices as listed on the store).
export const P = {
  1: { name: 'Motion Block Pant', price: 1599, mrp: 2099 },
  2: { name: 'Drift Parachute Pant', price: 1199, mrp: 2199 },
  3: { name: 'The Heritage Vest', price: 1999, mrp: 3699 },
  4: { name: 'Mystic Meadow Scarf Top', price: 899, mrp: 2899 },
  5: { name: 'Classic Beige Utility Shacket', price: 2099, mrp: 3499 },
  6: { name: 'The Winter Belle Dress', price: 1699, mrp: 3299 },
  7: { name: 'The Blair Ruched Skirt', price: 999, mrp: 1998 },
  8: { name: 'Streetcore Parachute Pants', price: 1499, mrp: 2199 },
  9: { name: 'Sagewood Pullover', price: 1899, mrp: 3499 },
  10: { name: 'Aurelia Ruffle Dress', price: 1299, mrp: 3999 },
  11: { name: 'Sienna Check Midi Skirt', price: 1099, mrp: 3899 },
  12: { name: 'The Maison Belted Jacket', price: 1599, mrp: 3999 },
  13: { name: 'Cozy Street Hooded Jacket', price: 1899, mrp: 2899 },
  14: { name: 'Graphite Armour Hoodie', price: 2299, mrp: 3899 },
  15: { name: 'Dusty Bloom Sweatshirt', price: 1799, mrp: 3499 },
  16: { name: 'Urban Fade Jeans', price: 1699, mrp: 4899 },
}

export const img = (id, small) => `/img/p${id}${small ? '-sm' : ''}.webp`
export const product = (id) => ({ id, ...P[id], img: img(id), imgSm: img(id, true) })
export const off = (p) => Math.round((1 - p.price / p.mrp) * 100)
export const inr = (n) => '₹' + n.toLocaleString('en-IN')

export const SALE_DROPS = [11, 4, 10, 16, 12].map(product)
export const EDIT = [6, 9, 14, 13, 12, 15, 11, 3].map(product)
export const FRESH = [13, 16, 11, 9, 15].map(product)
export const WOMEN = [6, 10, 4, 7, 12].map(product)
export const MEN = [14, 8, 5, 2, 3].map(product)

export const OFFERS = [
  { pct: 72, who: 'Women', line: 'Sienna Check Midi Skirt now ₹1,099', img: 11 },
  { pct: 65, who: 'Men', line: 'Urban Fade Jeans now ₹1,699', img: 16 },
  { pct: 66, who: 'Couple looks', line: 'White & Denim pair now ₹2,998', img: 10 },
]

export const BUDGETS = [
  { amt: '₹999', imgs: [4, 7] },
  { amt: '₹1,499', imgs: [2, 8] },
  { amt: '₹1,999', imgs: [13, 9] },
]

export const INDEX = [
  { n: '01', label: 'Women', sub: 'Dresses, skirts, tops and jackets', imgs: [4, 6, 7], href: '#women' },
  { n: '02', label: 'Men', sub: 'Hoodies, jackets, cargos and denim', imgs: [14, 8, 2], href: '#men' },
  { n: '03', label: 'Couple', sub: 'Matching looks in two pieces', imgs: [3, 15, 1], href: '#couple' },
]

export const LOOKBOOK = [
  { id: 11, tag: { x: '54%', y: '62%' } },
  { id: 3, tag: { x: '8%', y: '69%' } },
  { id: 15, tag: { x: '8%', y: '58%' } },
]

export const LOOKS = [
  { name: 'Earth Tones', pieces: 'Belted jacket + utility shacket', price: 3698, mrp: 7498 },
  { name: 'White & Denim', pieces: 'Ruffle dress + baggy jeans', price: 2998, mrp: 8898 },
  { name: 'Street Pair', pieces: 'Block pant + parachute pant', price: 2798, mrp: 4298 },
]

export const FAQ = [
  ['How does 90-minute delivery work?', 'Order on the app and a rider brings it from a store near you. Add your pincode in the app to see if 90-minute delivery reaches you.'],
  ['Can I return or exchange?', 'Yes, within 4 days of delivery, unused and with tags. We pick it up where available, and refunds go to your Khush Wallet.'],
  ['How can I pay?', 'UPI, debit and credit cards, or cash on delivery.'],
  ['Do both pieces of a couple look come together?', 'Yes. Pick a size for each of you and both pieces arrive in the same order.'],
  ['Do I need an account to order?', 'Sign in with your phone number and a one-time code. No password needed.'],
]

export const TICKER = ['90-minute delivery', 'Custom designed', '4-day easy returns', 'UPI · Cards · Cash on delivery', 'New drops every week']

export const STORE = {
  play: 'https://play.google.com/store/apps/details?id=com.khushpehno.app',
  ios: 'https://apps.apple.com/app/id6761365897',
}
