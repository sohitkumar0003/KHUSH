import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { motion, AnimatePresence, useScroll, useTransform, MotionConfig } from 'motion/react'
import logoSvg from './assets/logo.svg?raw'
const Logo = () => <span className="logo" dangerouslySetInnerHTML={{ __html: logoSvg }} />
import {
  img, inr, SALE_DROPS, EDIT, FRESH, WOMEN, MEN, OFFERS, BUDGETS, INDEX, LOOKBOOK, LOOKS, FAQ, TICKER, STORE, P,
} from './data'
import { Icon, Reveal, Label, Btn, ProductCard, Faq } from './components'
import { AuthModal, Drawer } from './overlays'

const ease = [0.22, 1, 0.36, 1]

function useLenis() {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.16, wheelMultiplier: 1.1, smoothWheel: true, anchors: { offset: -72, lerp: 0.12 } })
    ref.current = lenis
    let id
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis.destroy() }
  }, [])
  return ref
}

function Nav({ onAuth, onMenu }) {
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    let last = window.scrollY
    const on = () => {
      const y = window.scrollY
      setSolid(y > window.innerHeight * 0.7)
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 160); last = y }
    }
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const links = [['Women', '#women'], ['Men', '#men'], ['Couple', '#couple'], ['90-min delivery', '#delivery']]
  return (
    <header className={'nav' + (solid ? ' nav--solid' : '') + (hidden ? ' nav--hidden' : '')} onFocus={() => setHidden(false)}>
      <a href="#top" className="nav__logo" aria-label="KHUSH home"><Logo /></a>
      <nav className="nav__links" aria-label="Main">
        {links.map(([t, h]) => <a key={t} href={h}>{t}</a>)}
      </nav>
      <div className="nav__right">
        <motion.button className="nav__icon" aria-label="Wishlist" onClick={() => onAuth('wishlist')} whileTap={{ scale: 0.88 }}>
          <Icon name="heart" size={22} />
        </motion.button>
        <motion.button className="nav__icon" aria-label="Bag" onClick={() => onAuth('bag')} whileTap={{ scale: 0.88 }}>
          <Icon name="bag" size={22} />
        </motion.button>
        <button className="nav__login" onClick={() => onAuth('account')}>Login</button>
        <button className="nav__menu" aria-label="Open menu" onClick={onMenu}><Icon name="menu" size={24} /></button>
      </div>
    </header>
  )
}

function Ticker() {
  const row = [...TICKER, ...TICKER]
  return (
    <div className="ticker" aria-label={TICKER.join(', ')}>
      <div className="ticker__track" aria-hidden="true">
        {[0, 1].map((k) => (
          <div className="ticker__group" key={k}>
            {row.map((t, i) => <span key={i}>{t}<Icon name="bolt" size={16} /></span>)}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Sizes the hero heading so its widest line exactly fills the content width. */
function useFitText(ref, max = 330) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const fit = () => {
      el.style.fontSize = '100px'
      const lines = [...el.children]
      const column = getComputedStyle(el).flexDirection === 'column'
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0
      const widths = lines.map((l) => l.firstElementChild.getBoundingClientRect().width)
      const natural = column ? Math.max(...widths) : widths.reduce((a, b) => a + b, 0) + gap * (lines.length - 1)
      const parent = el.parentElement
      const cs = getComputedStyle(parent)
      const avail = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      let fs = Math.min(max, (100 * avail) / natural)
      el.style.fontSize = fs + 'px'
      // second pass: correct for padding and glyph side bearings
      const rects = lines.map((l) => l.firstElementChild.getBoundingClientRect())
      const actual = column ? Math.max(...rects.map((r) => r.width)) : rects[rects.length - 1].right - rects[0].left
      fs = Math.min(max, Math.floor(fs * (avail / actual) * 0.997 * 10) / 10)
      el.style.fontSize = fs + 'px'
    }
    fit()
    document.fonts?.ready.then(fit)
    const ro = new ResizeObserver(fit)
    ro.observe(el.parentElement)
    return () => ro.disconnect()
  }, [ref, max])
}

function Hero() {
  const ref = useRef(null)
  const h1 = useRef(null)
  useFitText(h1)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  const words = ['WEAR', 'YOUR JOY']
  return (
    <section className="hero" ref={ref} id="top">
      <div className="hero__photos">
        {[6, 14, 10].map((id, i) => (
          <motion.div key={id} className="hero__photo" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease, delay: i * 0.12 }}>
            <motion.img src={img(id)} alt={P[id].name} style={{ scale }} fetchPriority={i === 0 ? 'high' : 'auto'} />
          </motion.div>
        ))}
      </div>
      <div className="hero__shade" />
      <div className="hero__content wrap">
        <h1 className="hero__h1" aria-label="Wear your joy" ref={h1}>
          {words.map((w, i) => (
            <span className="hero__line" key={w}>
              <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.35 + i * 0.1 }}>{w}</motion.span>
            </span>
          ))}
        </h1>
        <motion.div className="hero__row" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.85 }}>
          <div className="hero__copy">
            <Label light>Fashion in 90 minutes</Label>
            <p>Clothes for women, men and couples, designed by KHUSH and brought to your door in 90 minutes. Order on the app, wear it tonight.</p>
          </div>
          <div className="hero__ctas">
            <Btn variant="light" href={STORE.play}>Get it on Google Play</Btn>
            <Btn variant="ghost-light" href={STORE.ios}>App Store</Btn>
          </div>
        </motion.div>
      </div>
      <Ticker />
    </section>
  )
}

function SectionHead({ label, title, side, link, dark }) {
  return (
    <div className="shead">
      <Reveal>
        <Label light={dark}>{label}</Label>
        <h2 className="h2">{title}</h2>
        {side && link && <p className="shead__sub">{side}</p>}
      </Reveal>
      {side && !link && <Reveal delay={0.1} className="shead__side"><p>{side}</p></Reveal>}
      {link && <Reveal delay={0.1}><a href="#" className={'textlink' + (dark ? ' textlink--light' : '')}>{link} <Icon name="arrow" size={18} /></a></Reveal>}
    </div>
  )
}

function Sale({ onAdd }) {
  return (
    <section className="sec sec--grey" id="sale">
      <div className="wrap">
        <div className="sale__top">
          <Reveal className="sale__panel">
            <Label light>Winter sale · On now</Label>
            <h2 className="sale__big">UP TO 72% OFF</h2>
            <p>Winter prices across the KHUSH edit for women, men and couples. The sale price is already on every product, so there is no code to remember, and 90-minute delivery still applies.</p>
            <Btn variant="light">Shop the sale</Btn>
          </Reveal>
          <div className="sale__offers">
            {OFFERS.map((o, i) => (
              <Reveal key={o.who} delay={0.08 * i}>
                <a href="#" className="offer">
                  <img src={img(o.img, true)} alt="" loading="lazy" />
                  <div>
                    <small>UP TO</small>
                    <strong>{o.pct}% OFF</strong>
                    <span className="offer__who">{o.who}</span>
                    <span className="offer__line">{o.line}</span>
                  </div>
                  <span className="sq"><Icon name="ne" size={22} /></span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="shead shead--small">
          <Reveal><h3 className="h3">Biggest price drops</h3></Reveal>
          <a href="#" className="textlink">See all sale pieces <Icon name="arrow" size={18} /></a>
        </div>
        <div className="grid5 rail">
          {SALE_DROPS.map((p) => <ProductCard key={p.id} p={p} badge="pct" save onAdd={onAdd} />)}
        </div>
      </div>
    </section>
  )
}

function Delivery() {
  const steps = [
    ['01', 'Order on the app', 'Pick your size, pay by UPI, card or cash'],
    ['02', 'Packed near you', 'Checked, bagged and handed to a rider'],
    ['03', 'Track it live', 'Watch the rider until the doorbell rings'],
  ]
  return (
    <section className="sec sec--black delivery" id="delivery">
      <div className="wrap delivery__in">
        <Reveal className="delivery__num" y={60}>90</Reveal>
        <div className="delivery__copy">
          <Reveal><Label light>Delivery</Label><h2 className="h2 h2--md">Minutes from checkout to your door</h2></Reveal>
          <Reveal delay={0.1}><p className="lead lead--light">Most fashion takes days. KHUSH comes the same evening, packed from a store near you and tracked live on the app the whole way.</p></Reveal>
          <div className="steps">
            {steps.map(([n, t, s], i) => (
              <Reveal key={n} delay={0.1 + i * 0.08} className="step">
                <span className="step__n">{n}</span><b>{t}</b><span>{s}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Edit({ onAdd }) {
  return (
    <section className="sec" id="edit">
      <div className="wrap">
        <div className="edit__top">
          <div className="edit__copy">
            <Reveal className="edit__meta"><span className="pill">New collection · Out now</span><span>8 pieces · Women & Men</span></Reveal>
            <Reveal delay={0.05}><h2 className="edit__h">THE<br />WINTER<br />EDIT</h2></Reveal>
            <Reveal delay={0.1}><p className="lead">Eight pieces for cold evenings out: a herringbone dress, a belted jacket, knit pullovers, a grey hoodie and a check midi skirt. Every one of them is designed by KHUSH and reaches you in 90 minutes.</p></Reveal>
            <Reveal delay={0.15} className="btnrow"><Btn>Shop the collection</Btn><Btn variant="ghost" href="#lookbook">See the lookbook</Btn></Reveal>
            <Reveal delay={0.2} className="stats">
              {[['08', 'pieces in the edit'], ['₹1,099', 'prices start from'], ['90 MIN', 'to your door']].map(([a, b]) => <div key={b}><b>{a}</b><span>{b}</span></div>)}
            </Reveal>
          </div>
          <div className="edit__photos">
            <Reveal className="edit__big zoom"><img src={img(12)} alt={P[12].name} loading="lazy" /></Reveal>
            <div className="edit__stack">
              <Reveal delay={0.1} className="zoom"><img src={img(9, true)} alt={P[9].name} loading="lazy" /></Reveal>
              <Reveal delay={0.18} className="zoom"><img src={img(13, true)} alt={P[13].name} loading="lazy" /></Reveal>
            </div>
          </div>
        </div>
        <div className="shead shead--small">
          <Reveal><h3 className="h3">The pieces</h3></Reveal>
          <a href="#" className="textlink">Shop all 8 pieces <Icon name="arrow" size={18} /></a>
        </div>
        <div className="grid8 rail">
          {EDIT.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.04} className="piece">
              <a href="#" className="zoom"><img src={p.imgSm} alt={p.name} loading="lazy" /></a>
              <b className="piece__n">{String(i + 1).padStart(2, '0')}</b>
              <span>{p.name}</span>
              <b>{inr(p.price)}</b>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Fresh() {
  return (
    <section className="sec sec--black fresh">
      <div className="wrap"><SectionHead dark label="New in this week" title="FRESH DROPS" link="See all in the app" /></div>
      <div className="fresh__grid rail">
        {FRESH.map((p) => <ProductCard key={p.id} p={p} dark />)}
      </div>
    </section>
  )
}

function Shop({ id, grey, label, title, side, link, items, onAdd }) {
  return (
    <section className={'sec' + (grey ? ' sec--grey' : '')} id={id}>
      <div className="wrap">
        <SectionHead label={label} title={title} side={side} link={link} />
        <div className="grid5 rail">{items.map((p) => <ProductCard key={p.id} p={p} onAdd={onAdd} />)}</div>
      </div>
    </section>
  )
}

function Budget() {
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead label="Shop by price" title="PICK YOUR BUDGET" side="Every price band has pieces for women, men and couples, and all of them come with 90-minute delivery." />
        <div className="budget">
          {BUDGETS.map((b, i) => (
            <Reveal key={b.amt} delay={i * 0.08}>
              <a href="#" className="budget__tile">
                <div className="budget__top"><div><small>UNDER</small><strong>{b.amt}</strong></div><span className="sq sq--light"><Icon name="ne" size={24} /></span></div>
                <div className="budget__imgs">{b.imgs.map((id) => <div key={id} className="zoom"><img src={img(id, true)} alt={P[id].name} loading="lazy" /></div>)}</div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function ThreeWays() {
  return (
    <section className="sec sec--grey">
      <div className="wrap">
        <SectionHead label="Shop by" title="THREE WAYS TO SHOP" side="Switch between women, men and couple at the top of the app and the whole feed changes with you." />
        <div className="index">
          {INDEX.map((r, i) => (
            <Reveal key={r.n} delay={i * 0.06}>
              <a href={r.href} className="index__row">
                <span className="index__n">{r.n}</span>
                <span className="index__label">{r.label}</span>
                <span className="index__sub">{r.sub}</span>
                <span className="index__imgs">{r.imgs.map((id) => <img key={id} src={img(id, true)} alt="" loading="lazy" />)}</span>
                <span className="sq"><Icon name="ne" size={24} /></span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Lookbook() {
  return (
    <section className="sec sec--black lookbook" id="lookbook">
      <div className="wrap"><SectionHead dark label="Lookbook" title="STYLED BY KHUSH" side="Tap a tag in the app to shop the exact piece in the picture, in your size." /></div>
      <div className="lookbook__row">
        {LOOKBOOK.map((l, i) => (
          <Reveal key={l.id} delay={i * 0.08} className={'look zoom' + (i === 0 ? ' look--big' : '')}>
            <img src={img(l.id)} alt={P[l.id].name} loading="lazy" />
            <a href="#" className="look__tag" style={{ left: l.tag.x, top: l.tag.y }}>
              <span><b>{P[l.id].name}</b>{inr(P[l.id].price)}</span><i><Icon name="plus" size={14} /></i>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Couple() {
  return (
    <section className="couple" id="couple">
      <div className="couple__photos">
        {[12, 5].map((id, i) => <Reveal key={id} delay={i * 0.08} className="zoom"><img src={img(id)} alt={P[id].name} loading="lazy" /></Reveal>)}
      </div>
      <div className="couple__copy">
        <div>
          <Reveal><Label>Only on the app</Label><h2 className="h2 h2--xl">MADE TO MATCH</h2></Reveal>
          <Reveal delay={0.1}><p className="lead">Couple looks pair two KHUSH pieces, one for each of you. Pick both sizes, add the pair in one tap and it arrives together in one 90-minute order.</p></Reveal>
        </div>
        <div className="looks">
          {LOOKS.map((l, i) => (
            <Reveal key={l.name} delay={i * 0.06}>
              <a href="#" className="looks__row"><b>{l.name}</b><span>2 pieces · {l.pieces}</span><strong>{inr(l.price)}</strong><s>{inr(l.mrp)}</s></a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function FaqSec() {
  return (
    <section className="sec sec--grey faq" id="faq">
      <div className="wrap faq__in">
        <Reveal className="faq__copy">
          <Label>FAQ</Label>
          <h2 className="h2">GOOD TO KNOW</h2>
          <p className="lead">Still stuck? Write to support@khushpehno.com or message us on WhatsApp from the app.</p>
        </Reveal>
        <Reveal delay={0.1}><Faq items={FAQ} /></Reveal>
      </div>
    </section>
  )
}

function App_() {
  return (
    <section className="sec sec--black app">
      <div className="wrap app__in">
        <div className="app__copy">
          <Reveal><Label light>The KHUSH app</Label><h2 className="h2 h2--xl">THE WHOLE STORE IN YOUR POCKET</h2></Reveal>
          <Reveal delay={0.1}><p className="lead lead--light">Sign in with your phone number, save what you love to your wishlist and track every order live. Returns are booked from the app within 4 days of delivery.</p></Reveal>
          <Reveal delay={0.15} className="btnrow"><Btn variant="light" href={STORE.play}>Get it on Google Play</Btn><Btn variant="ghost-light" href={STORE.ios}>App Store</Btn></Reveal>
        </div>
        <div className="app__phones">
          <motion.img className="phone phone--a" src="/img/app-home.webp" alt="KHUSH app home screen" loading="lazy"
            initial={{ y: 80, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease }} />
          <motion.img className="phone phone--b" src="/img/app-product.webp" alt="KHUSH app product page" loading="lazy"
            initial={{ y: 120, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease, delay: 0.12 }} />
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const mark = useRef(null)
  useFitText(mark, 2000)
  const cols = [
    ['Shop', ['Women', 'Men', 'Couple looks', 'New in']],
    ['Help', ['Shipping', 'Exchange & Returns', 'Refund & Cancellation', 'Payment', 'FAQs']],
    ['Company', ['About', 'Blog', 'Contact', 'Terms', 'Privacy policy']],
    ['Reach us', ['support@khushpehno.com', 'WhatsApp us', 'Sector 69, Noida', 'Instagram']],
  ]
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand"><h2>NEW DROPS, FIRST.</h2><p>Turn on notifications in the app to hear about new pieces and couple looks the day they land.</p></div>
          <div className="footer__cols">
            {cols.map(([h, items]) => (
              <div key={h}><Label>{h}</Label>{items.map((i) => <a key={i} href={i.includes('@') ? `mailto:${i}` : '#'}>{i}</a>)}</div>
            ))}
          </div>
        </div>
        <p className="footer__mark" aria-label="KHUSH" ref={mark}>
          <span className="footer__line">
            <motion.span className="footer__letters" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }}
              transition={{ staggerChildren: 0.09 }}>
              {'KHUSH'.split('').map((ch, i) => (
                <motion.span key={i} aria-hidden="true" variants={{ hidden: { y: '105%' }, show: { y: 0 } }}
                  transition={{ duration: 0.9, ease }}>{ch}</motion.span>
              ))}
            </motion.span>
          </span>
        </p>
        <div className="footer__bottom"><span>© 2026 KHUSH PEHNO. All rights reserved.</span><span>90-minute delivery in serviceable pincodes only.</span></div>
      </div>
    </footer>
  )
}

export default function App() {
  const useLenisRef = useLenis()
  const onAdd = undefined
  const lenis = useLenisRef
  const [auth, setAuth] = useState(null)
  const [menu, setMenu] = useState(false)
  const overlay = !!auth || menu
  useEffect(() => {
    if (overlay) return
    const t = setTimeout(() => { const a = document.activeElement; if (a && a.closest('.nav') && !a.matches(':focus-visible')) a.blur() }, 80)
    return () => clearTimeout(t)
  }, [overlay])
  useEffect(() => {
    const l = lenis.current
    if (overlay) { l?.stop(); document.documentElement.classList.add('is-locked') }
    else { l?.start(); document.documentElement.classList.remove('is-locked') }
  }, [overlay, lenis])
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip">Skip to content</a>
      <Nav onAuth={setAuth} onMenu={() => setMenu(true)} />
      <main id="main">
        <Hero />
        <Sale onAdd={onAdd} />
        <Delivery />
        <Edit onAdd={onAdd} />
        <Fresh />
        <Shop id="women" label="Women" title="SHOP WOMEN" side="Dresses, skirts, tops and jackets from the KHUSH women's edit, each one ready in 90 minutes." items={WOMEN} onAdd={onAdd} link="See all women" />
        <Shop id="men" grey label="Men" title="SHOP MEN" side="Hoodies, jackets, cargos and vests from the KHUSH men's edit, each one ready in 90 minutes." items={MEN} onAdd={onAdd} link="See all men" />
        <Budget />
        <ThreeWays />
        <Lookbook />
        <Couple />
        <FaqSec />
        <App_ />
      </main>
      <Footer />
      <Drawer open={menu} onClose={() => setMenu(false)} onAuth={setAuth} />
      <AuthModal open={!!auth} reason={auth || 'account'} onClose={() => setAuth(null)} />
    </MotionConfig>
  )
}
