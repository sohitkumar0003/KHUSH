import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import logoSvg from './assets/logo.svg?raw'
import { inr, off, TICKER } from './data'
import { useStore } from './store'

const paths = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  back: <path d="M19 12H5M11 6l-6 6 6 6" />,
  ne: <path d="M7 17 17 7M8 7h9v9" />,
  bolt: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor" />,
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  bag: <><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8a3 3 0 0 1 6 0" /></>,
  search: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></>,
  down: <path d="m6 9 6 6 6-6" />,
  check: <path d="M5 12l5 5 9-10" />,
  pin: <><path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z" /><circle cx="12" cy="10" r="2" /></>,
  truck: <><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="17" r="1.5" /><circle cx="17" cy="17" r="1.5" /></>,
  ret: <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" />,
  cash: <><rect x="3" y="6" width="18" height="12" /><circle cx="12" cy="12" r="2.5" /></>,
  lock: <><rect x="4" y="11" width="16" height="10" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
  home: <><path d="M4 11 12 4l8 7v9H4z" /><path d="M10 20v-5h4v5" /></>,
  card: <><rect x="3" y="6" width="18" height="12" /><path d="M3 10h18" /></>,
  bank: <path d="M3 10h18L12 4zM5 10v8M9 10v8M15 10v8M19 10v8M3 20h18" />,
  phone: <><rect x="7" y="3" width="10" height="18" /><path d="M11 18h2" /></>,
  call: <path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  chat: <path d="M4 5h16v11H9l-5 4z" />,
  mail: <><rect x="3" y="5" width="18" height="14" /><path d="m3 6 9 7 9-7" /></>,
  wallet: <><rect x="3" y="6" width="18" height="14" /><path d="M3 10h18M16 15h2" /></>,
  logout: <path d="M10 4H4v16h6M15 8l4 4-4 4M19 12H9" />,
  filter: <><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></>,
  tag: <><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.5" /></>,
  swap: <path d="M4 8h14l-4-4M20 16H6l4 4" />,
  calendar: <><rect x="4" y="5" width="16" height="15" /><path d="M4 10h16M9 3v4M15 3v4" /></>,
  bell: <><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" /><path d="M10 20h4" /></>,
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />,
  trend: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  ruler: <><path d="M3 17 17 3l4 4L7 21z" /><path d="m7 13 2 2M10 10l2 2M13 7l2 2" /></>,
  share: <><circle cx="6" cy="12" r="2" /><circle cx="18" cy="6" r="2" /><circle cx="18" cy="18" r="2" /><path d="m8 11 8-4M8 13l8 4" /></>,
  edit: <path d="M4 20h4L19 9l-4-4L4 16z" />,
}

export function Icon({ name, size = 20, filled, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
      fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="square">
      {paths[name]}
    </svg>
  )
}

export const ease = [0.22, 1, 0.36, 1]

export function Logo() {
  return <span className="logo" dangerouslySetInnerHTML={{ __html: logoSvg }} />
}

/** Fades a block up once when it first enters the viewport. */
export function Reveal({ children, delay = 0, y = 28, className, as = 'div' }) {
  const M = motion[as]
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 0.8, ease, delay }}>
      {children}
    </M>
  )
}

export function Label({ children, light }) {
  return <p className={'label' + (light ? ' label--light' : '')}>[ {children} ]</p>
}

/** Button that is a router link (to), an outside link (href) or a button (onClick). */
export function Btn({ children, variant = 'solid', to, href, onClick, full, type = 'button', icon = 'arrow', disabled }) {
  const cls = `btn btn--${variant}${full ? ' btn--full' : ''}`
  const inner = <><span>{children}</span>{icon && <Icon name={icon} size={18} />}</>
  if (to) return <Link className={cls} to={to} onClick={onClick}>{inner}</Link>
  if (href) return <a className={cls} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{inner}</a>
  return <button className={cls} type={type} onClick={onClick} disabled={disabled}>{inner}</button>
}

export function TextLink({ to, children, light }) {
  return <Link to={to} className={'textlink' + (light ? ' textlink--light' : '')}>{children} <Icon name="arrow" size={18} /></Link>
}

export function Tag90() {
  return <span className="tag90"><Icon name="bolt" size={12} /><span className="tag90__t">90 MIN</span></span>
}

export function Price({ p, big }) {
  return (
    <p className={'price' + (big ? ' price--big' : '')}>
      <b>{inr(p.price)}</b> <s>{inr(p.mrp)}</s> <em>−{off(p)}%</em>
    </p>
  )
}

export function WishButton({ id, className = 'pcard__heart', size = 18 }) {
  const { wish, toggleWish, user, openAuth } = useStore()
  const liked = wish.includes(id)
  return (
    <motion.button className={className} aria-label={liked ? 'Remove from wishlist' : 'Save to wishlist'} aria-pressed={liked}
      whileTap={{ scale: 0.85 }}
      onClick={(e) => { e.preventDefault(); if (!user) openAuth('wishlist', () => toggleWish(id)); else toggleWish(id) }}>
      <Icon name="heart" size={size} filled={liked} />
    </motion.button>
  )
}

export function ProductCard({ p, badge = 'tag', dark, save, sizes = '(max-width: 760px) 60vw, 22vw' }) {
  return (
    <motion.article className={'pcard' + (dark ? ' pcard--dark' : '')} whileHover={{ y: -2 }} transition={{ duration: 0.25 }}>
      <Link to={`/product/${p.slug}`} className="pcard__media" aria-label={p.name}>
        <img src={p.img} srcSet={`${p.imgSm} 560w, ${p.img} 1100w`} sizes={sizes} alt={p.name} loading="lazy" />
        {badge === 'tag' && <Tag90 />}
        {badge === 'pct' && <span className="pcard__pct">−{off(p)}%</span>}
        {badge === 'sold' && <span className="badge">Sold out</span>}
      </Link>
      {!dark && <WishButton id={p.id} />}
      <Link to={`/product/${p.slug}`} className="pcard__meta">
        <h3>{p.name}</h3>
        {dark ? <p className="price"><b>{inr(p.price)}</b> <s>{inr(p.mrp)}</s></p> : <Price p={p} />}
        {save && <p className="pcard__save">You save {inr(p.mrp - p.price)}</p>}
      </Link>
    </motion.article>
  )
}

export function Faq({ items, initial = 0 }) {
  const [open, setOpen] = useState(initial)
  return (
    <div className="faq__list">
      {items.map(([q, a, tag], i) => {
        const isOpen = open === i
        return (
          <div className="faq__item" key={q}>
            <button className="faq__q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
              {tag && <span className="faq__tag">{tag}</span>}
              <span className="faq__qt">{q}</span>
              <span className={'faq__icon' + (isOpen ? ' is-open' : '')}><Icon name={isOpen ? 'minus' : 'plus'} size={20} /></span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div className="faq__a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }}>
                  <p>{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

/** Sizes a heading so its widest line exactly fills the content width. */
export function useFitText(ref, max = 330) {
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

export function Header({ overlay }) {
  const { totals, user, wish, openAuth, setMenu, setSearch } = useStore()
  const nav = useNavigate()
  const [solid, setSolid] = useState(!overlay)
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    let last = window.scrollY
    const on = () => {
      const y = window.scrollY
      setSolid(!overlay || y > window.innerHeight * 0.7)
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 160); last = y }
    }
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [overlay])
  const gate = (reason, to) => () => (user ? nav(to) : openAuth(reason, () => nav(to)))
  const links = [['Sale', '/sale'], ['Women', '/shop?g=women'], ['Men', '/shop?g=men'], ['Couple', '/couple'], ['Winter Edit', '/winter-edit'], ['90-min delivery', '/#delivery']]
  return (
    <header className={'nav' + (solid ? ' nav--solid' : '') + (hidden ? ' nav--hidden' : '')} onFocus={() => setHidden(false)}>
      <div className="nav__brand">
        <Link to="/" className="nav__logo" aria-label="KHUSH home"><Logo /></Link>
        <button className="nav__search" aria-label="Search" onClick={() => setSearch(true)}><Icon name="search" size={18} /><span>Search dresses, jackets…</span></button>
      </div>
      <nav className="nav__links" aria-label="Main">
        {links.map(([t, h]) => <NavLink key={t} to={h}>{t}</NavLink>)}
      </nav>
      <div className="nav__right">
        <motion.button className="nav__icon" aria-label={`Wishlist, ${wish.length} saved`} onClick={gate('wishlist', '/wishlist')} whileTap={{ scale: 0.88 }}>
          <Icon name="heart" size={22} filled={!!user && wish.length > 0} />
        </motion.button>
        <motion.button className="nav__icon nav__bag" aria-label={`Bag, ${totals.count} items`} onClick={gate('bag', '/bag')} whileTap={{ scale: 0.88 }}>
          <Icon name="bag" size={22} />
          {totals.count > 0 && <span className="nav__count">{totals.count}</span>}
        </motion.button>
        {user
          ? <Link to="/account/orders" className="nav__login">Account</Link>
          : <button className="nav__login" onClick={() => openAuth('account')}>Login</button>}
        <button className="nav__menu" aria-label="Open menu" onClick={() => setMenu(true)}><Icon name="menu" size={24} /></button>
      </div>
    </header>
  )
}

export function Ticker() {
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

export function TrustStrip() {
  const items = [['bolt', '90-minute delivery', 'In serviceable pincodes'], ['ret', '4-day easy returns', 'Pickup from your door'], ['cash', 'Cash on delivery', 'Or UPI and cards'], ['lock', 'Secure checkout', 'Payments are encrypted']]
  return (
    <section className="trust" aria-label="Why shop with KHUSH">
      <div className="wrap trust__in">
        {items.map(([i, t, s]) => (
          <div className="trust__item" key={t}><span className="sq sq--sm"><Icon name={i} size={20} /></span><div><b>{t}</b><span>{s}</span></div></div>
        ))}
      </div>
    </section>
  )
}

export function Footer() {
  const mark = useRef(null)
  useFitText(mark, 2000)
  const cols = [
    ['Shop', [['Women', '/shop?g=women'], ['Men', '/shop?g=men'], ['Couple looks', '/couple'], ['Winter Edit', '/winter-edit'], ['Sale', '/sale']]],
    ['Help', [['Track order', '/account/orders'], ['Shipping', '/shipping-delivery-policy'], ['Exchange & Returns', '/return-policy'], ['Refund & Cancellation', '/refund-cancel-policy'], ['FAQs', '/faqs']]],
    ['Company', [['About', '/about-us'], ['Blog', '/blog'], ['Contact', '/contact-us'], ['Terms', '/terms-conditions'], ['Privacy policy', '/privacy-policy']]],
    ['Reach us', [['support@khushpehno.com', 'mailto:support@khushpehno.com'], ['WhatsApp us', 'https://wa.me/917303843137'], ['Sector 69, Noida', '/contact-us'], ['Payment & earning', '/payment-policy']]],
  ]
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand"><h2>NEW DROPS, FIRST.</h2><p>Turn on notifications in the app to hear about new pieces and couple looks the day they land.</p></div>
          <div className="footer__cols">
            {cols.map(([h, items]) => (
              <div key={h}><Label>{h}</Label>{items.map(([t, to]) => (to.startsWith('/') ? <Link key={t} to={to}>{t}</Link> : <a key={t} href={to} target={to.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{t}</a>))}</div>
            ))}
          </div>
        </div>
        <p className="footer__mark" aria-label="KHUSH" ref={mark}>
          <span className="footer__line">
            <motion.span className="footer__letters" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} transition={{ staggerChildren: 0.09 }}>
              {'KHUSH'.split('').map((ch, i) => (
                <motion.span key={i} aria-hidden="true" variants={{ hidden: { y: '105%' }, show: { y: 0 } }} transition={{ duration: 0.9, ease }}>{ch}</motion.span>
              ))}
            </motion.span>
          </span>
        </p>
        <div className="footer__bottom"><span>© 2026 KHUSH PEHNO. All rights reserved.</span><span>90-minute delivery in serviceable pincodes only.</span></div>
      </div>
    </footer>
  )
}

export function Crumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {items.map(([t, to], i) => (
        <span key={t}>{i > 0 && <i>/</i>}{to ? <Link to={to}>{t}</Link> : <b>{t}</b>}</span>
      ))}
    </nav>
  )
}

export function SectionHead({ label, title, side, link, to, dark }) {
  return (
    <div className="shead">
      <Reveal>
        {label && <Label light={dark}>{label}</Label>}
        <h2 className="h2">{title}</h2>
        {side && link && <p className="shead__sub">{side}</p>}
      </Reveal>
      {side && !link && <Reveal delay={0.1} className="shead__side"><p>{side}</p></Reveal>}
      {link && <Reveal delay={0.1}><TextLink to={to || '/shop'} light={dark}>{link}</TextLink></Reveal>}
    </div>
  )
}

export function Radio({ on }) {
  return <span className={'radio' + (on ? ' is-on' : '')} aria-hidden="true" />
}

export function SizePicker({ sizes, value, onChange, label = 'Select size', error, chart, onChart }) {
  return (
    <div className="sizes">
      <div className="sizes__head"><span>{label}</span>{chart && <button className="linkbtn" onClick={onChart}>Size chart</button>}</div>
      <div className="sizes__row" role="radiogroup" aria-label={label}>
        {sizes.map((s) => (
          <button key={s} role="radio" aria-checked={value === s} className={'size' + (value === s ? ' is-on' : '')} onClick={() => onChange(s)}>{s}</button>
        ))}
      </div>
      {error && <p className="field__err" role="alert">{error}</p>}
    </div>
  )
}

export function Field({ label, error, textarea, prefix, ...rest }) {
  return (
    <label className="field">
      <span>{label}</span>
      <div className={'field__box' + (prefix ? ' field__box--prefix' : '')}>
        {prefix && <b>{prefix}</b>}
        {textarea ? <textarea rows={5} aria-invalid={!!error} {...rest} /> : <input aria-invalid={!!error} {...rest} />}
      </div>
      {error && <small className="field__err" role="alert">{error}</small>}
    </label>
  )
}

export function Empty({ icon, title, text, children }) {
  return (
    <section className="empty wrap">
      {icon && <span className="empty__icon"><Icon name={icon} size={44} /></span>}
      <h1 className="h2">{title}</h1>
      <p className="lead">{text}</p>
      <div className="btnrow">{children}</div>
    </section>
  )
}
