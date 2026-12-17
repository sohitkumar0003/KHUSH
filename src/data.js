// Product, policy and help content taken from khushpehno.com and the KHUSH app design.

const SIZES = ['S', 'M', 'L', 'XL', 'XXL']

export const PRODUCTS = [
  { id: 1, name: 'Motion Block Pant', price: 1599, mrp: 2099, gender: 'men', cat: 'Pants & jeans' },
  { id: 2, name: 'Drift Parachute Pant', price: 1199, mrp: 2199, gender: 'men', cat: 'Pants & jeans' },
  { id: 3, name: 'The Heritage Vest', price: 1999, mrp: 3699, gender: 'men', cat: 'Vests' },
  { id: 4, name: 'Mystic Meadow Scarf Top', price: 899, mrp: 2899, gender: 'women', cat: 'Tops' },
  {
    id: 5, name: 'Classic Beige Utility Shacket', price: 2099, mrp: 3499, gender: 'men', cat: 'Jackets & shackets',
    sizes: [...SIZES, 'XXXL'], colour: 'Beige',
    desc: 'A versatile shacket in a subtle textured fabric with a structured fit, flap pockets and classic button detailing. Perfect for smart-casual, everyday layering.',
    details: [['Fabric', 'Linen'], ['Fit', 'Regular relaxed fit'], ['Colour', 'Light beige'], ['Closure', 'Full button front'], ['Pockets', 'Two flap pockets']],
    care: 'Machine wash cold, inside out. Do not bleach or dry clean.',
    chart: [['S', '40'], ['M', '42'], ['L', '44'], ['XL', '46'], ['XXL', '48']],
  },
  { id: 6, name: 'The Winter Belle Dress', price: 1699, mrp: 3299, gender: 'women', cat: 'Dresses' },
  { id: 7, name: 'The Blair Ruched Skirt', price: 999, mrp: 1998, gender: 'women', cat: 'Skirts' },
  { id: 8, name: 'Streetcore Parachute Pants', price: 1499, mrp: 2199, gender: 'men', cat: 'Pants & jeans' },
  { id: 9, name: 'Sagewood Pullover', price: 1899, mrp: 3499, gender: 'men', cat: 'Hoodies & sweatshirts' },
  { id: 10, name: 'Aurelia Ruffle Dress', price: 1299, mrp: 3999, gender: 'women', cat: 'Dresses' },
  { id: 11, name: 'Sienna Check Midi Skirt', price: 1099, mrp: 3899, gender: 'women', cat: 'Skirts' },
  {
    id: 12, name: 'The Maison Belted Jacket', price: 1599, mrp: 3999, gender: 'women', cat: 'Jackets & shackets',
    details: [['Fabric', 'Cable knit & velvet'], ['Fit', 'Boxy, defined waist'], ['Colour', 'Camel, black lapels'], ['Closure', 'Double button + belt']],
    care: 'Dry clean only.',
  },
  { id: 13, name: 'Cozy Street Hooded Jacket', price: 1899, mrp: 2899, gender: 'women', cat: 'Jackets & shackets' },
  { id: 14, name: 'Graphite Armour Hoodie', price: 2299, mrp: 3899, gender: 'men', cat: 'Hoodies & sweatshirts' },
  { id: 15, name: 'Dusty Bloom Sweatshirt', price: 1799, mrp: 3499, gender: 'men', cat: 'Hoodies & sweatshirts' },
  { id: 16, name: 'Urban Fade Jeans', price: 1699, mrp: 4899, gender: 'men', cat: 'Pants & jeans' },
  {
    id: 17, name: 'The Golden Grace Black Lehenga', price: 3199, mrp: 7699, gender: 'women', cat: 'Festive', soldOut: true,
    details: [['Fabric', 'Organza'], ['Silhouette', 'Voluminous flared'], ['Colour', 'Black with antique gold'], ['Set', 'Lehenga, blouse, dupatta']],
  },
  {
    id: 18, name: 'The Peetambar Kurta Set', price: 2099, mrp: 3799, gender: 'men', cat: 'Festive', soldOut: true,
    details: [['Fabric', 'Dupioni silk kurta, cotton pajama'], ['Fit', 'Regular fit'], ['Colour', 'Pastel lemon yellow'], ['Set', '1 kurta + 1 pajama']],
  },
].map((p) => ({
  sizes: SIZES,
  ...p,
  slug: p.name.toLowerCase().replace(/^the /, '').replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''),
  img: `/img/p${p.id}.webp`,
  imgSm: `/img/p${p.id}-sm.webp`,
}))

export const byId = (id) => PRODUCTS.find((p) => p.id === id)
export const bySlug = (s) => PRODUCTS.find((p) => p.slug === s)
export const img = (id, small) => `/img/p${id}${small ? '-sm' : ''}.webp`
export const product = byId
export const off = (p) => Math.round((1 - p.price / p.mrp) * 100)
export const inr = (n) => '₹' + n.toLocaleString('en-IN')

/** Products a shopper can buy now (sold-out pieces are never promoted). */
export const LIVE = PRODUCTS.filter((p) => !p.soldOut)
export const CATEGORIES = ['Dresses', 'Skirts', 'Tops', 'Jackets & shackets', 'Hoodies & sweatshirts', 'Pants & jeans', 'Vests']

export const SALE_DROPS = [11, 4, 10, 16, 12].map(byId)
export const EDIT = [6, 9, 14, 13, 12, 15, 11, 3].map(byId)
export const FRESH = [13, 16, 11, 9, 15].map(byId)
export const WOMEN = [6, 10, 4, 7, 12].map(byId)
export const MEN = [14, 8, 5, 2, 3].map(byId)

export const OFFERS = [
  { pct: 72, who: 'Women', line: 'Sienna Check Midi Skirt now ₹1,099', img: 11, to: '/shop?g=women' },
  { pct: 65, who: 'Men', line: 'Urban Fade Jeans now ₹1,699', img: 16, to: '/shop?g=men' },
  { pct: 66, who: 'Couple looks', line: 'White & Denim pair now ₹2,998', img: 10, to: '/couple' },
]

export const BUDGETS = [
  { amt: '₹999', max: 999, imgs: [4, 7] },
  { amt: '₹1,499', max: 1499, imgs: [2, 8] },
  { amt: '₹1,999', max: 1999, imgs: [13, 9] },
]

export const INDEX = [
  { n: '01', label: 'Women', sub: 'Dresses, skirts, tops and jackets', imgs: [4, 6, 7], href: '/shop?g=women' },
  { n: '02', label: 'Men', sub: 'Hoodies, jackets, cargos and denim', imgs: [14, 8, 2], href: '/shop?g=men' },
  { n: '03', label: 'Couple', sub: 'Matching looks in two pieces', imgs: [3, 15, 1], href: '/couple' },
]

export const LOOKBOOK = [
  { id: 11, tag: { x: '54%', y: '62%' } },
  { id: 3, tag: { x: '8%', y: '69%' } },
  { id: 15, tag: { x: '8%', y: '58%' } },
]

export const COUPLES = [
  { slug: 'earth-tones', name: 'Earth Tones', her: 12, him: 5, pieces: 'Belted jacket + utility shacket',
    desc: 'A camel cable-knit belted jacket for her and a beige linen utility shacket for him. Warm, textured, made to stand side by side.',
    care: ['Her: dry clean only.', 'Him: machine wash cold, inside out.'] },
  { slug: 'white-and-denim', name: 'White & Denim', her: 10, him: 16, pieces: 'Ruffle dress + baggy jeans' },
  { slug: 'grey-winter', name: 'Grey Winter', her: 13, him: 14, pieces: 'Hooded jacket + armour hoodie' },
  { slug: 'olive-match', name: 'Olive Match', her: 4, him: 9, pieces: 'Scarf top + textured pullover' },
  { slug: 'street-pair', name: 'Street Pair', her: 1, him: 2, pieces: 'Block pant + parachute pant' },
  { slug: 'festive-pair', name: 'The Festive Pair', her: 17, him: 18, pieces: 'Organza lehenga + silk kurta set', soldOut: true,
    desc: 'A black-and-gold organza lehenga for her and a pastel lemon dupioni silk kurta set for him.',
    care: ['Her: dry clean only.', 'Him: dry clean only.'] },
].map((c) => {
  const h = byId(c.her), m = byId(c.him)
  return { ...c, price: h.price + m.price, mrp: h.mrp + m.mrp }
})
export const LOOKS = COUPLES.filter((c) => !c.soldOut).slice(0, 3)

export const FAQ = [
  ['How does 90-minute delivery work?', 'Order on KHUSH and a rider brings it from a store near you. Add your pincode on any product to see if 90-minute delivery reaches you.'],
  ['Can I return or exchange?', 'Yes, within 4 days of delivery, unused and with tags. We pick it up where available, and refunds go to your Khush Wallet.'],
  ['How can I pay?', 'UPI, debit and credit cards, net banking, wallets, or cash on delivery for eligible orders.'],
  ['Do both pieces of a couple look come together?', 'Yes. Pick a size for each of you and both pieces arrive in the same order.'],
  ['Do I need an account to order?', 'Sign in with your phone number and a one-time code. No password needed.'],
]

export const HELP = [
  ['Returns', 'What is your return policy?', 'You can return or exchange items within 4 days of delivery in original condition. Refunds are credited to your Khush Wallet.'],
  ['Orders', 'Where can I track my order?', 'Once your order is shipped, you’ll receive a tracking link via SMS or email. You can also track your order anytime from the “My Orders” section in your account.'],
  ['Delivery', 'How long does delivery take?', 'Delivery usually takes 3–7 business days depending on your location. Remote areas may require additional time. You’ll receive estimated delivery details during checkout.'],
  ['Orders', 'How do I cancel my order?', 'You can cancel your order from the “My Orders” section before it is shipped. If the order has already been shipped, you can request a return after delivery.'],
  ['Payments', 'What payment methods do you accept?', 'We accept Credit/Debit Cards, UPI, Net Banking, Wallets, and Cash on Delivery (COD) for eligible orders.'],
  ['Refunds', 'Where will I receive my refund after a return is approved?', 'Refunds are processed to the Khush Wallet. Once your return is approved, the refund amount will be credited to your wallet balance. You can use this balance for future purchases on Khush. Refunds are typically credited within 5–10 business days.'],
]

export const TICKER = ['90-minute delivery', 'Custom designed', '4-day easy returns', 'UPI · Cards · Cash on delivery', 'New drops every week']

export const STORE = {
  play: 'https://play.google.com/store/apps/details?id=com.khushpehno.app',
  ios: 'https://apps.apple.com/app/id6761365897',
}

export const CONTACT = {
  email: 'support@khushpehno.com',
  whatsapp: '+91 73038 43137',
  whatsappLink: 'https://wa.me/917303843137',
  address: 'B-127, B Block, Sector 69, Noida, Uttar Pradesh 201309',
}

/** Delhi NCR prefixes used to preview the 90-minute check. Replace with the live serviceable-pincode API. */
export const NINETY_MIN_PREFIXES = ['110', '201', '122', '121']
export const ninetyMin = (pin) => /^\d{6}$/.test(pin) && NINETY_MIN_PREFIXES.some((p) => pin.startsWith(p))

export const POLICIES = [
  { path: '/shipping-delivery-policy', short: 'Shipping', title: 'Shipping and delivery policy',
    intro: 'KHUSH delivers across India. Delivery timelines and charges depend on your location and the delivery option chosen at checkout.',
    sections: [
      ['Delivery options', ['We offer standard delivery, express delivery (where available), and same-day or quick delivery in select pin codes. Options and charges are shown at checkout based on your pincode.']],
      ['Processing time', ['Orders are processed within 1–2 business days. Delivery time starts after the order is shipped. You will receive tracking details once the order is dispatched.']],
      ['Shipping charges', ['Shipping charges may apply based on order value, weight, and destination. Free delivery may be offered on orders above a certain value or for specific promotions.']],
    ] },
  { path: '/return-policy', short: 'Returns', title: 'Return policy', meta: 'Khush Lifestyle Private Limited',
    intro: 'At Khush Lifestyle Private Limited, we strive to ensure that you love every purchase. If for any reason you are not completely satisfied, we offer a simple return process.',
    sections: [
      ['1. Return window', ['Customers may request a return or an exchange within 4 days from the date of delivery of the product (maximum one exchange per item).']],
      ['2. Eligibility for return', ['To be eligible for a return:', ['The product must be unused, unworn, unwashed, and in its original condition.', 'All original tags, packaging, invoices, and accessories (if any) must be intact.', 'Products showing signs of use, damage, or alteration will not be accepted.']]],
      ['3. Refund method', ['Once the returned product passes our quality inspection, the refund amount will be credited to the customer’s Khush Wallet.', ['Wallet credits can be used for future purchases on our platform.', 'Refunds for cancelled prepaid orders are also credited to your Khush Wallet.', 'No cash refund or bank transfer will be provided unless required under applicable law.']]],
      ['4. Non-returnable items', [['Products purchased during clearance or final sale', 'Innerwear, lingerie, socks, or personal hygiene items', 'Customized or made-to-order products', 'Gift cards / promotional items']]],
      ['5. Return process', [['Contact our customer support team within 4 days of delivery.', 'Share your order number and reason for return.', 'Our team will arrange pickup (where service is available) or guide you through the return shipping process.']]],
      ['6. Quality check & approval', ['Returned products will undergo a quality check upon receipt. If approved, wallet credit will be processed within 5–7 business days.']],
      ['7. Damaged / wrong product', ['If you receive a damaged, defective, or incorrect product, please report it within 48 hours of delivery with supporting images/videos for faster resolution.']],
      ['8. Cancellation', ['Orders can be canceled before dispatch. Once shipped, cancellation may not be possible, but the return policy will apply.']],
      ['9. Company rights', ['Khush Lifestyle Private Limited reserves the right to reject returns that do not meet the above conditions and to modify this policy at any time without prior notice.']],
    ] },
  { path: '/refund-cancel-policy', short: 'Refund', title: 'Refund and cancel policy',
    intro: 'At KHUSH, we want you to be satisfied with your purchase. If you are not completely satisfied, you may request a refund or cancel your order subject to the following conditions.',
    sections: [
      ['Eligibility', ['Returns and exchanges are available for items in original condition within 4 days of delivery.']],
      ['How to request', ['Contact our support team with your order number and reason for refund or cancellation. We will process eligible requests within 5–7 business days. All refunds are credited to your Khush Wallet, which you can use for future purchases.']],
      ['Cancellation window', ['Orders can be cancelled free of charge before shipment. Any amount paid online for a cancelled item is credited to your Khush Wallet. Once shipped, our standard return and refund policy applies.']],
    ] },
  { path: '/payment-policy', short: 'Payment', title: 'Payment & earning policy',
    intro: 'How creators and designers earn on KHUSH, when commissions settle, and the minimum withdrawal amount.',
    sections: [
      ['Creator earning flow', [['Post & tag apparel: post a picture or reel on the community tab with your purchased item tagged on it.', 'User purchase: any user viewing your post can click on the tagged item and complete a purchase.', 'Verify commission: commission settles once delivery is complete and the 4-day return and exchange window has closed.', 'Earn & cash out: receive a flat commission of 2.5% of the item price. Redeem your wallet balance once it reaches ₹5.']]],
      ['Designer earning flow', [['Submit project portfolio: add your project portfolio page from the designer dashboard and wait for admin approval.', 'Launch collections: once approved, design and launch your signature collaborative clothing products with us.', 'Sales verification: royalty commission is verified once the items are delivered and the customer return period closes.', 'Lifetime royalties: earn a lifetime commission of 1% on every sale of your clothes. If tagged by a creator, they earn 2.5% too.']]],
      ['Payment terms & limits', [['Creator commission rate: a flat 2.5% on the item price of any apparel tagged in community posts or reels, once purchased by other users.', 'Designer sales share: a lifetime commission of 1% on designer clothes purchases once delivered.', 'Minimum redemption limit: wallet balances can be redeemed once they reach ₹5. Withdrawals below this limit are not allowed.']]],
    ] },
  { path: '/terms-conditions', short: 'Terms', title: 'Terms and conditions', meta: 'Effective date: September 23, 2026 · Version 1.0',
    intro: 'These Terms & Conditions (“Terms”) govern your access to and use of the Khush website, mobile application (if applicable), and related products and services (collectively, the “Platform”). By accessing our Platform, creating an account, or placing an order with Khush, you agree to these Terms. Please read them carefully before using our services.',
    sections: [
      ['Contents', [['1. Acceptance of Terms', '2. Eligibility & Use of the Platform', '3. Products, Images & Pricing', '4. Orders & Order Acceptance', '5. Payments', '6. Shipping & Delivery', '7. Returns, Exchanges & Refunds', '8. Cancellations', '9. User Accounts & Account Security', '10. Promotions, Offers & Discount Codes', '11. Intellectual Property Rights', '12. AI-Generated & AI-Enhanced Images', '13. Third-Party Services & Links', '14. Reviews, Feedback & User Content', '15. Limitation of Liability', '16. Privacy & Personal Information', '17. Grievances & Customer Support', '18. Force Majeure', '19. Changes to These Terms', '20. Severability', '21. No Waiver', '22. Governing Law & Jurisdiction', '23. Entire Agreement', '24. Contact Us', '25. Your Agreement']]],
      ['1. Acceptance of Terms', ['By accessing or using the Khush Platform, you confirm that you have read, understood, and agreed to be bound by these Terms & Conditions, our Privacy Policy, our Return, Exchange & Refund Policy, our Shipping & Delivery Policy, and any other policies, guidelines, or notices made available on the Platform from time to time.', 'If you do not agree with these Terms, please do not use the Platform or place an order with us. Nothing contained in these Terms is intended to limit or exclude any rights available to consumers under applicable Indian law.']],
      ['2. Eligibility & Use of the Platform', ['You may use our Platform only for lawful purposes and in accordance with these Terms. By placing an order, you represent that the information provided by you is true, accurate, complete, and current.', 'You agree not to:', ['use the Platform for any unlawful or fraudulent purpose;', 'interfere with or attempt to compromise the security or functionality of the Platform;', 'impersonate another person or provide false information;', 'misuse promotional offers, discount codes, referral benefits, or other benefits offered by Khush;', 'copy, reproduce, scrape, commercially exploit, or misuse Platform content without authorization; or', 'engage in any activity that may harm Khush, its customers, or its service providers.']]],
      ['3. Products, Images & Pricing', ['We make reasonable efforts to ensure that product descriptions, photographs, specifications, availability, and prices displayed on our Platform are accurate and up to date. However, please note that:', ['actual product colours may vary slightly depending on lighting, photography, editing, and your device or screen settings;', 'minor variations in colour, texture, print placement, stitching, or finish may occur, particularly where products involve handcrafted or artisanal processes;', 'prices, offers, discounts, and product availability may change from time to time;', 'promotional offers may be subject to additional terms and validity periods; and', 'we may modify or discontinue a product, subject to applicable law.']]],
    ],
    note: { text: 'Sections 4 to 25 are on the KHUSH website.', href: 'https://khushpehno.com/terms-conditions' } },
  { path: '/privacy-policy', short: 'Privacy', title: 'Privacy policy',
    intro: 'KHUSH values your privacy. This policy explains how we collect, use, and protect your personal information.',
    sections: [
      ['Information we collect', [['Personal details (name, email, phone, address)', 'Payment details via secure gateways', 'Browsing & purchase history']]],
      ['How we use your information', [['To process and deliver orders', 'Provide customer support', 'Send updates, offers, and promotions']]],
      ['Data protection', ['Your data is stored securely and never shared for marketing without your consent. You can request account deletion anytime via Contact Us.']],
      ['Cookies & tracking', ['We use cookies to enhance your browsing experience and analyze website traffic.']],
      ['Your rights', ['You can access, update, or delete your personal data anytime. Contact us at support@khushpehno.com.']],
      ['AI-generated images', ['Some images displayed on the Khush website may be generated or enhanced using artificial intelligence (AI). While these images are intended to represent fictional individuals or illustrative concepts, they may, in rare cases, bear an unintended resemblance to real persons.', 'If you believe that an image on our website resembles you or infringes upon your rights, please contact us at support@khushpehno.com. We will review the matter promptly and take appropriate action, including the removal of the image where deemed necessary.']],
      ['Governing law and jurisdiction', ['This Privacy Policy shall be governed by and construed in accordance with the laws of India. Any dispute, claim, or legal proceeding arising out of or relating to this Privacy Policy shall be subject to the exclusive jurisdiction of the competent courts located in Noida, Uttar Pradesh, India.']],
    ] },
]

export const BLOG = [
  { cat: 'Editorial', img: 6, title: 'Welcome to Khush Pehno – Your Everyday Fashion Destination', excerpt: 'Discover KhushPehno, your everyday online fashion destination for men and women in India. Explore trendy clothing, affordable fashion, stylish collections, and a seamless shopping experience designed around comfort and convenience.', date: 'November 26, 2026' },
  { cat: 'Editorial', img: 9, title: 'Why Shopping Online Is Easy with KhushPehno: A Complete Shopping Experience', excerpt: 'Discover how KhushPehno makes online clothing shopping easier with a user-friendly website and mobile app, secure checkout, convenient product filters, shipment tracking, authentic product details, and customer reviews.', date: 'November 6, 2026' },
  { cat: 'High fashion', img: 16, title: 'Denim Jacket for Women: Styling Tips & Outfit Ideas', excerpt: 'Discover easy ways to style a denim jacket for women with dresses, jeans, kurtis, jumpsuits and more. Explore outfit ideas, fitting tips and styling tricks for every occasion.', date: 'November 2, 2026' },
]
