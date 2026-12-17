import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { Icon, Btn, Label, ease } from './components'
import { LIVE, byId, inr } from './data'
import { useStore } from './store'

/** Closes on Escape and keeps keyboard focus inside the open panel. */
export function useDialog(open, onClose, panelRef) {
  useEffect(() => {
    if (!open) return
    const prev = document.activeElement
    const t = setTimeout(() => panelRef.current?.querySelector('input, button, a')?.focus(), 60)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !panelRef.current) return
      const f = [...panelRef.current.querySelectorAll('a[href], button:not([disabled]), input, textarea')]
      if (!f.length) return
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey); prev?.focus?.({ preventScroll: true }) }
  }, [open, onClose, panelRef])
}

/** Centred modal on desktop, bottom sheet on phones. */
export function Modal({ open, onClose, label, children, wide }) {
  const panel = useRef(null)
  useDialog(open, onClose, panel)
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="overlay overlay--center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.div ref={panel} className={'modal' + (wide ? ' modal--wide' : '')} role="dialog" aria-modal="true" aria-label={label}
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }} transition={{ duration: 0.4, ease }}>
            <span className="modal__grab" aria-hidden="true" />
            <button className="modal__close" aria-label="Close" onClick={onClose}><Icon name="close" size={20} /></button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Panel that slides in from the right. */
export function Drawer({ open, onClose, label, children, width = 460 }) {
  const panel = useRef(null)
  useDialog(open, onClose, panel)
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.aside ref={panel} className="drawer" style={{ '--w': width + 'px' }} role="dialog" aria-modal="true" aria-label={label}
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.5, ease }}>
            {children}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const REASONS = {
  wishlist: ['Your wishlist', 'Log in to save the pieces you love and see them on any device.'],
  notify: ['Get back-in-stock alerts', 'Log in and we will message you the moment this piece is back.'],
  bag: ['Your bag', 'Log in to see your bag and check out with 90-minute delivery.'],
  checkout: ['Checkout', 'Log in to check out. We use your number for delivery updates.'],
  account: ['Welcome to KHUSH', 'Log in or create an account with your phone number. No password needed.'],
}

export function AuthModal() {
  const { ui, closeAuth, signIn } = useStore()
  const open = !!ui.auth
  const [tab, setTab] = useState('login')
  const [step, setStep] = useState('phone')
  const [phone, setPhone] = useState('')
  const [name, setName] = useState('')
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [wait, setWait] = useState(0)
  useEffect(() => { if (open) { setStep('phone'); setOtp(''); setError('') } }, [open])
  useEffect(() => { if (!wait) return; const t = setTimeout(() => setWait((w) => w - 1), 1000); return () => clearTimeout(t) }, [wait])
  const [title, text] = REASONS[ui.auth] || REASONS.account
  const submitPhone = (e) => {
    e.preventDefault()
    if (tab === 'signup' && name.trim().length < 2) return setError('Enter your name')
    if (!/^[6-9]\d{9}$/.test(phone)) return setError('Enter a valid 10-digit mobile number')
    setError(''); setStep('otp'); setWait(30)
  }
  const submitOtp = (e) => {
    e.preventDefault()
    if (!/^\d{6}$/.test(otp)) return setError('Enter the 6-digit code')
    setError(''); signIn(phone, tab === 'signup' ? name.trim() : '')
  }
  return (
    <Modal open={open} onClose={closeAuth} label="Log in">
      <Label>{title}</Label>
      <h2 className="modal__h">{step === 'otp' ? 'Enter the code' : tab === 'login' ? 'Log in' : 'Create account'}</h2>
      <p className="modal__text">{step === 'otp' ? `We sent a 6-digit code to +91 ${phone.slice(0, 5)} ${phone.slice(5)}.` : text}</p>
      {step === 'phone' ? (
        <>
          <div className="tabs" role="tablist">
            {[['login', 'Log in'], ['signup', 'Sign up']].map(([t, l]) => (
              <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'is-on' : ''} onClick={() => { setTab(t); setError('') }}>
                {l}{tab === t && <motion.span layoutId="tabline" className="tabs__line" />}
              </button>
            ))}
          </div>
          <form onSubmit={submitPhone} noValidate className="stack">
            {tab === 'signup' && (
              <label className="field"><span>Full name</span><div className="field__box"><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name" /></div></label>
            )}
            <label className="field"><span>Mobile number</span>
              <div className="field__box field__box--prefix"><b>+91</b>
                <input inputMode="numeric" autoComplete="tel-national" maxLength={10} value={phone} placeholder="10-digit mobile number"
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} aria-invalid={!!error} />
              </div>
            </label>
            {error && <p className="field__err" role="alert">{error}</p>}
            <Btn type="submit" full>{tab === 'login' ? 'Send code' : 'Create account'}</Btn>
          </form>
          <p className="modal__fine">By continuing you agree to the KHUSH <Link to="/terms-conditions" onClick={closeAuth}>Terms</Link> and <Link to="/privacy-policy" onClick={closeAuth}>Privacy policy</Link>.</p>
        </>
      ) : (
        <form onSubmit={submitOtp} noValidate className="stack">
          <label className="field"><span>6-digit code</span>
            <div className="field__box"><input className="otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} aria-invalid={!!error} placeholder="••••••" /></div>
          </label>
          {error && <p className="field__err" role="alert">{error}</p>}
          <div className="row-between">
            {wait ? <span className="muted">Resend code in 0:{String(wait).padStart(2, '0')}</span> : <button type="button" className="linkbtn" onClick={() => setWait(30)}>Resend code</button>}
            <button type="button" className="linkbtn" onClick={() => setStep('phone')}>Change number</button>
          </div>
          <Btn type="submit" full>Verify and continue</Btn>
        </form>
      )}
    </Modal>
  )
}

export function MenuDrawer() {
  const { ui, setMenu, openAuth, user, signOut } = useStore()
  const nav = useNavigate()
  const close = () => setMenu(false)
  const go = (to) => { close(); nav(to) }
  const shop = [['Sale · up to 72% off', '/sale'], ['The Winter Edit', '/winter-edit'], ['Shop all', '/shop'], ['Women', '/shop?g=women'], ['Men', '/shop?g=men'], ['Couple looks', '/couple']]
  const help = [['90-minute delivery', '/#delivery'], ['Track order', '/account/orders'], ['FAQs', '/faqs'], ['Exchange & Returns', '/return-policy'], ['Contact us', '/contact-us']]
  const gated = (reason, to) => () => { close(); if (user) nav(to); else setTimeout(() => openAuth(reason, () => nav(to)), 320) }
  return (
    <Drawer open={ui.menu} onClose={close} label="Menu">
      <div className="drawer__top"><Label>Menu</Label><button className="iconbtn" aria-label="Close menu" onClick={close}><Icon name="close" size={22} /></button></div>
      <nav className="drawer__shop" aria-label="Shop">
        {shop.map(([t, to], i) => (
          <motion.button key={t} onClick={() => go(to)} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease }}>
            {t}<Icon name="arrow" size={20} />
          </motion.button>
        ))}
      </nav>
      <div className="drawer__quick">
        <button onClick={gated('wishlist', '/wishlist')}><Icon name="heart" size={20} /><span>Wishlist</span></button>
        <button onClick={gated('bag', '/bag')}><Icon name="bag" size={20} /><span>Bag</span></button>
      </div>
      <div className="drawer__help"><Label>Help</Label>{help.map(([t, to]) => <button key={t} onClick={() => go(to)}>{t}</button>)}</div>
      <div className="drawer__auth">
        {user
          ? <div className="btnrow"><Btn onClick={() => go('/account/orders')} full>My account</Btn><Btn variant="ghost" icon="logout" full onClick={() => { signOut(); close() }}>Log out</Btn></div>
          : <Btn full onClick={() => { close(); setTimeout(() => openAuth('account'), 320) }}>Log in or sign up</Btn>}
      </div>
    </Drawer>
  )
}

export function SearchOverlay() {
  const { ui, setSearch } = useStore()
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const close = () => setSearch(false)
  const panel = useRef(null)
  useDialog(ui.search, close, panel)
  const term = q.trim().toLowerCase()
  const hits = useMemo(() => (term ? LIVE.filter((p) => (p.name + ' ' + p.cat + ' ' + p.gender).toLowerCase().includes(term)) : []), [term])
  const go = (s) => { close(); setQ(''); nav('/search?q=' + encodeURIComponent(s)) }
  const trending = ['Winter Edit', 'Couple looks', 'Parachute pants', 'Midi skirts']
  return (
    <AnimatePresence>
      {ui.search && (
        <motion.div className="overlay overlay--top" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && close()}>
          <motion.div ref={panel} className="search" role="dialog" aria-modal="true" aria-label="Search"
            initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={{ duration: 0.35, ease }}>
            <form className="search__bar wrap" onSubmit={(e) => { e.preventDefault(); if (term) go(q.trim()) }}>
              <Icon name="search" size={32} />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search dresses, jackets…" aria-label="Search KHUSH" />
              <button type="button" className="linkbtn" onClick={close}>Close <Icon name="close" size={18} /></button>
            </form>
            <div className="search__body wrap">
              <div className="search__side">
                <Label>{term ? 'Matching categories' : 'Trending on KHUSH'}</Label>
                {(term ? [...new Set(hits.map((h) => h.cat))] : trending).map((t) => (
                  <button key={t} className="search__sugg" onClick={() => (t === 'Winter Edit' ? (close(), nav('/winter-edit')) : t === 'Couple looks' ? (close(), nav('/couple')) : go(t))}>
                    <Icon name={term ? 'search' : 'trend'} size={16} />{t}
                  </button>
                ))}
              </div>
              <div className="search__results">
                {term && <div className="row-between"><Label>Products · {hits.length} {hits.length === 1 ? 'match' : 'matches'}</Label>{hits.length > 0 && <button className="textlink" onClick={() => go(q.trim())}>See all results <Icon name="arrow" size={16} /></button>}</div>}
                {term && hits.length === 0 && <p className="lead">Nothing for “{q}” yet. Try dresses, jackets or couple looks.</p>}
                <div className="search__grid">
                  {(term ? hits.slice(0, 4) : [12, 13, 5, 6].map(byId)).map((p) => (
                    <Link key={p.id} to={`/product/${p.slug}`} onClick={close} className="search__item">
                      <img src={p.imgSm} alt="" loading="lazy" /><span>{p.name}</span><b>{inr(p.price)}</b>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function AddedDrawer() {
  const { ui, closeAdded, user, openAuth, totals } = useStore()
  const nav = useNavigate()
  const line = ui.added
  const p = line && !line.couple ? byId(line.id) : null
  const go = (to, reason) => () => { closeAdded(); if (user) nav(to); else setTimeout(() => openAuth(reason, () => nav(to)), 320) }
  return (
    <Drawer open={!!line} onClose={closeAdded} label="Added to bag" width={500}>
      <div className="drawer__top"><h2 className="added__h"><span className="sq sq--xs"><Icon name="check" size={14} /></span>Added to bag</h2><button className="iconbtn" aria-label="Close" onClick={closeAdded}><Icon name="close" size={22} /></button></div>
      {line && (
        <div className="added__item">
          <img src={p ? p.imgSm : byId(line.her).imgSm} alt="" />
          <div>
            <b>{p ? p.name : line.name}</b>
            <span>{p ? `Size ${line.size}` : `Her ${line.sizes[0]} · Him ${line.sizes[1]}`} · Qty 1</span>
            <span className="added__eta"><Icon name="bolt" size={14} /> 90-minute delivery where available</span>
          </div>
        </div>
      )}
      <div className="row-between added__total"><span>Bag · {totals.count} {totals.count === 1 ? 'piece' : 'pieces'}</span><b>{inr(totals.price)}</b></div>
      <div className="stack">
        <Btn full onClick={go('/checkout', 'checkout')}>Checkout</Btn>
        <Btn full variant="ghost" onClick={go('/bag', 'bag')}>View bag</Btn>
      </div>
    </Drawer>
  )
}

export function SizeChart({ open, onClose, p }) {
  return (
    <Modal open={open} onClose={onClose} label="Size chart">
      <Label>{p?.name}</Label>
      <h2 className="modal__h">Size chart</h2>
      <table className="chart">
        <thead><tr><th>Size</th><th>Chest (in)</th></tr></thead>
        <tbody>{p?.chart?.map(([s, c]) => <tr key={s}><td>{s}</td><td>{c}</td></tr>)}</tbody>
      </table>
      <p className="tip"><Icon name="ruler" size={20} />Measure around the fullest part of your chest with the tape flat. Between two sizes? Pick the larger one for a relaxed fit.</p>
      <Btn full onClick={onClose}>Back to product</Btn>
    </Modal>
  )
}
