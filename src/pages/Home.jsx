import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { img, inr, byId, SALE_DROPS, EDIT, FRESH, WOMEN, MEN, OFFERS, BUDGETS, INDEX, LOOKBOOK, LOOKS, FAQ, STORE } from '../data'
import { Icon, Reveal, Label, Btn, ProductCard, Faq, SectionHead, TextLink, Ticker, useFitText, ease } from '../components'

function Hero() {
  const ref = useRef(null)
  const h1 = useRef(null)
  useFitText(h1)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08])
  return (
    <section className="hero" ref={ref} id="top">
      <div className="hero__photos">
        {[6, 14, 10].map((id, i) => (
          <motion.div key={id} className="hero__photo" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease, delay: i * 0.12 }}>
            <motion.img src={img(id)} alt={byId(id).name} style={{ scale }} fetchPriority={i === 0 ? 'high' : 'auto'} />
          </motion.div>
        ))}
      </div>
      <div className="hero__shade" />
      <div className="hero__content wrap">
        <h1 className="hero__h1" aria-label="Wear your joy" ref={h1}>
          {['WEAR', 'YOUR JOY'].map((w, i) => (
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

function Sale() {
  return (
    <section className="sec sec--grey" id="sale">
      <div className="wrap">
        <div className="sale__top">
          <Reveal className="sale__panel">
            <Label light>Winter sale · On now</Label>
            <h2 className="sale__big">UP TO 72% OFF</h2>
            <p>Winter prices across the KHUSH edit for women, men and couples. The sale price is already on every product, so there is no code to remember, and 90-minute delivery still applies.</p>
            <Btn variant="light" to="/sale">Shop the sale</Btn>
          </Reveal>
          <div className="sale__offers">
            {OFFERS.map((o, i) => (
              <Reveal key={o.who} delay={0.08 * i}>
                <Link to={o.to} className="offer">
                  <img src={img(o.img, true)} alt="" loading="lazy" />
                  <div><small>UP TO</small><strong>{o.pct}% OFF</strong><span className="offer__who">{o.who}</span><span className="offer__line">{o.line}</span></div>
                  <span className="sq"><Icon name="ne" size={22} /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="shead shead--small">
          <Reveal><h3 className="h3">Biggest price drops</h3></Reveal>
          <TextLink to="/sale">See all sale pieces</TextLink>
        </div>
        <div className="grid5 rail">{SALE_DROPS.map((p) => <ProductCard key={p.id} p={p} badge="pct" save />)}</div>
      </div>
    </section>
  )
}

function Delivery() {
  const steps = [['01', 'Order on the app', 'Pick your size, pay by UPI, card or cash'], ['02', 'Packed near you', 'Checked, bagged and handed to a rider'], ['03', 'Track it live', 'Watch the rider until the doorbell rings']]
  return (
    <section className="sec sec--black delivery" id="delivery">
      <div className="wrap delivery__in">
        <Reveal className="delivery__num" y={60}>90</Reveal>
        <div className="delivery__copy">
          <Reveal><Label light>Delivery</Label><h2 className="h2 h2--md">Minutes from checkout to your door</h2></Reveal>
          <Reveal delay={0.1}><p className="lead lead--light">Most fashion takes days. KHUSH comes the same evening, packed from a store near you and tracked live on the app the whole way.</p></Reveal>
          <div className="steps">
            {steps.map(([n, t, s], i) => <Reveal key={n} delay={0.1 + i * 0.08} className="step"><span className="step__n">{n}</span><b>{t}</b><span>{s}</span></Reveal>)}
          </div>
        </div>
      </div>
    </section>
  )
}

function Edit() {
  return (
    <section className="sec" id="edit">
      <div className="wrap">
        <div className="edit__top">
          <div className="edit__copy">
            <Reveal className="edit__meta"><span className="pill">New collection · Out now</span><span>8 pieces · Women & Men</span></Reveal>
            <Reveal delay={0.05}><h2 className="edit__h">THE<br />WINTER<br />EDIT</h2></Reveal>
            <Reveal delay={0.1}><p className="lead">Eight pieces for cold evenings out: a herringbone dress, a belted jacket, knit pullovers, a grey hoodie and a check midi skirt. Every one of them is designed by KHUSH and reaches you in 90 minutes.</p></Reveal>
            <Reveal delay={0.15} className="btnrow"><Btn to="/winter-edit">Shop the collection</Btn><Btn variant="ghost" href="#lookbook">See the lookbook</Btn></Reveal>
            <Reveal delay={0.2} className="stats">{[['08', 'pieces in the edit'], ['₹1,099', 'prices start from'], ['90 MIN', 'to your door']].map(([a, b]) => <div key={b}><b>{a}</b><span>{b}</span></div>)}</Reveal>
          </div>
          <div className="edit__photos">
            <Reveal className="edit__big zoom"><img src={img(12)} alt={byId(12).name} loading="lazy" /></Reveal>
            <div className="edit__stack">
              <Reveal delay={0.1} className="zoom"><img src={img(9, true)} alt={byId(9).name} loading="lazy" /></Reveal>
              <Reveal delay={0.18} className="zoom"><img src={img(13, true)} alt={byId(13).name} loading="lazy" /></Reveal>
            </div>
          </div>
        </div>
        <div className="shead shead--small"><Reveal><h3 className="h3">The pieces</h3></Reveal><TextLink to="/winter-edit">Shop all 8 pieces</TextLink></div>
        <div className="grid8 rail">
          {EDIT.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.04} className="piece">
              <Link to={`/product/${p.slug}`} className="zoom"><img src={p.imgSm} alt={p.name} loading="lazy" /></Link>
              <b className="piece__n">{String(i + 1).padStart(2, '0')}</b><span>{p.name}</span><b>{inr(p.price)}</b>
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
      <div className="wrap"><SectionHead dark label="New in this week" title="FRESH DROPS" link="Shop all" to="/shop" /></div>
      <div className="fresh__grid rail">{FRESH.map((p) => <ProductCard key={p.id} p={p} dark />)}</div>
    </section>
  )
}

function ShopRow({ id, grey, label, title, side, link, to, items }) {
  return (
    <section className={'sec' + (grey ? ' sec--grey' : '')} id={id}>
      <div className="wrap">
        <SectionHead label={label} title={title} side={side} link={link} to={to} />
        <div className="grid5 rail">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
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
              <Link to={`/shop?max=${b.max}`} className="budget__tile">
                <div className="budget__top"><div><small>UNDER</small><strong>{b.amt}</strong></div><span className="sq sq--light"><Icon name="ne" size={24} /></span></div>
                <div className="budget__imgs">{b.imgs.map((id) => <div key={id} className="zoom"><img src={img(id, true)} alt={byId(id).name} loading="lazy" /></div>)}</div>
              </Link>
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
              <Link to={r.href} className="index__row">
                <span className="index__n">{r.n}</span><span className="index__label">{r.label}</span><span className="index__sub">{r.sub}</span>
                <span className="index__imgs">{r.imgs.map((id) => <img key={id} src={img(id, true)} alt="" loading="lazy" />)}</span>
                <span className="sq"><Icon name="ne" size={24} /></span>
              </Link>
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
      <div className="wrap"><SectionHead dark label="Lookbook" title="STYLED BY KHUSH" side="Tap a tag to shop the exact piece in the picture, in your size." /></div>
      <div className="lookbook__row">
        {LOOKBOOK.map((l, i) => {
          const p = byId(l.id)
          return (
            <Reveal key={l.id} delay={i * 0.08} className={'look zoom' + (i === 0 ? ' look--big' : '')}>
              <img src={p.img} alt={p.name} loading="lazy" />
              <Link to={`/product/${p.slug}`} className="look__tag" style={{ left: l.tag.x, top: l.tag.y }}><span><b>{p.name}</b>{inr(p.price)}</span><i><Icon name="plus" size={14} /></i></Link>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function Couple() {
  return (
    <section className="couple" id="couple">
      <div className="couple__photos">{[12, 5].map((id, i) => <Reveal key={id} delay={i * 0.08} className="zoom"><img src={img(id)} alt={byId(id).name} loading="lazy" /></Reveal>)}</div>
      <div className="couple__copy">
        <div>
          <Reveal><Label>Only on KHUSH</Label><h2 className="h2 h2--xl">MADE TO MATCH</h2></Reveal>
          <Reveal delay={0.1}><p className="lead">Couple looks pair two KHUSH pieces, one for each of you. Pick both sizes, add the pair in one tap and it arrives together in one 90-minute order.</p></Reveal>
        </div>
        <div className="looks">
          {LOOKS.map((l, i) => (
            <Reveal key={l.name} delay={i * 0.06}>
              <Link to={`/couple/${l.slug}`} className="looks__row"><b>{l.name}</b><span>2 pieces · {l.pieces}</span><strong>{inr(l.price)}</strong><s>{inr(l.mrp)}</s></Link>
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
          <Label>FAQ</Label><h2 className="h2">GOOD TO KNOW</h2>
          <p className="lead">Still stuck? Write to support@khushpehno.com or see all <Link to="/faqs" className="inline">help topics</Link>.</p>
        </Reveal>
        <Reveal delay={0.1}><Faq items={FAQ} /></Reveal>
      </div>
    </section>
  )
}

function AppSec() {
  return (
    <section className="sec sec--black app">
      <div className="wrap app__in">
        <div className="app__copy">
          <Reveal><Label light>The KHUSH app</Label><h2 className="h2 h2--xl">THE WHOLE STORE IN YOUR POCKET</h2></Reveal>
          <Reveal delay={0.1}><p className="lead lead--light">Sign in with your phone number, save what you love to your wishlist and track every order live. Returns are booked from the app within 4 days of delivery.</p></Reveal>
          <Reveal delay={0.15} className="btnrow"><Btn variant="light" href={STORE.play}>Get it on Google Play</Btn><Btn variant="ghost-light" href={STORE.ios}>App Store</Btn></Reveal>
        </div>
        <div className="app__phones">
          <motion.img className="phone phone--a" src="/img/app-home.webp" alt="KHUSH app home screen" loading="lazy" initial={{ y: 80, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease }} />
          <motion.img className="phone phone--b" src="/img/app-product.webp" alt="KHUSH app product page" loading="lazy" initial={{ y: 120, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease, delay: 0.12 }} />
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Sale />
      <Delivery />
      <Edit />
      <Fresh />
      <ShopRow id="women" label="Women" title="SHOP WOMEN" side="Dresses, skirts, tops and jackets from the KHUSH women's edit, each one ready in 90 minutes." items={WOMEN} link="See all women" to="/shop?g=women" />
      <ShopRow id="men" grey label="Men" title="SHOP MEN" side="Hoodies, jackets, cargos and vests from the KHUSH men's edit, each one ready in 90 minutes." items={MEN} link="See all men" to="/shop?g=men" />
      <Budget />
      <ThreeWays />
      <Lookbook />
      <Couple />
      <FaqSec />
      <AppSec />
    </>
  )
}
