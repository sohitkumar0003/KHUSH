import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Icon } from './components'

const ease = [0.22, 1, 0.36, 1]

/** Closes on Escape and keeps keyboard focus inside the open panel. */
function useDialog(open, onClose, panelRef) {
  useEffect(() => {
    if (!open) return
    const prev = document.activeElement
    const t = setTimeout(() => panelRef.current?.querySelector('input, button, a')?.focus(), 60)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !panelRef.current) return
      const f = [...panelRef.current.querySelectorAll('a[href], button, input')].filter((x) => !x.disabled)
      if (!f.length) return
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey); prev?.focus?.() }
  }, [open, onClose, panelRef])
}

const REASONS = {
  wishlist: { title: 'Your wishlist', text: 'Log in to save the pieces you love and see them on any device.' },
  bag: { title: 'Your bag', text: 'Log in to see your bag and check out with 90-minute delivery.' },
  account: { title: 'Welcome to KHUSH', text: 'Log in or create an account with your phone number. No password needed.' },
}

export function AuthModal({ open, reason = 'account', onClose }) {
  const panel = useRef(null)
  const [tab, setTab] = useState('login')
  const [step, setStep] = useState('phone')
  const [phone, setPhone] = useState('')
  const [name, setName] = useState('')
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  useDialog(open, onClose, panel)
  useEffect(() => { if (open) { setStep('phone'); setOtp(''); setError('') } }, [open])

  const r = REASONS[reason] || REASONS.account
  const submitPhone = (e) => {
    e.preventDefault()
    if (tab === 'signup' && name.trim().length < 2) return setError('Enter your name')
    if (!/^[6-9]\d{9}$/.test(phone)) return setError('Enter a valid 10-digit mobile number')
    setError(''); setStep('otp')
  }
  const submitOtp = (e) => {
    e.preventDefault()
    if (!/^\d{6}$/.test(otp)) return setError('Enter the 6-digit code')
    setError(''); onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="overlay overlay--center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.div ref={panel} className="auth" role="dialog" aria-modal="true" aria-labelledby="auth-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.4, ease }}>
            <button className="auth__close" aria-label="Close" onClick={onClose}><Icon name="close" size={22} /></button>
            <p className="label">[ {r.title} ]</p>
            <h2 id="auth-title" className="auth__h">{step === 'otp' ? 'Enter the code' : tab === 'login' ? 'Log in' : 'Create account'}</h2>
            <p className="auth__text">{step === 'otp' ? `We sent a 6-digit code to +91 ${phone}.` : r.text}</p>

            {step === 'phone' && (
              <>
                <div className="auth__tabs" role="tablist">
                  {['login', 'signup'].map((t) => (
                    <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'is-on' : ''} onClick={() => { setTab(t); setError('') }}>
                      {t === 'login' ? 'Log in' : 'Sign up'}
                      {tab === t && <motion.span layoutId="tabline" className="auth__tabline" />}
                    </button>
                  ))}
                </div>
                <form onSubmit={submitPhone} noValidate>
                  {tab === 'signup' && (
                    <label className="field"><span>Full name</span>
                      <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
                    </label>
                  )}
                  <label className="field"><span>Mobile number</span>
                    <div className="field__phone"><b>+91</b>
                      <input inputMode="numeric" autoComplete="tel-national" maxLength={10} value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} aria-invalid={!!error} aria-describedby="auth-err" />
                    </div>
                  </label>
                  <p id="auth-err" className="field__err" role="alert">{error}</p>
                  <button className="btn btn--full" type="submit"><span>{tab === 'login' ? 'Send code' : 'Create account'}</span><Icon name="arrow" size={18} /></button>
                </form>
                <p className="auth__fine">By continuing you agree to the KHUSH <a href="#">Terms</a> and <a href="#">Privacy policy</a>.</p>
              </>
            )}

            {step === 'otp' && (
              <form onSubmit={submitOtp} noValidate>
                <label className="field"><span>6-digit code</span>
                  <input className="field__otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} aria-invalid={!!error} aria-describedby="otp-err" />
                </label>
                <p id="otp-err" className="field__err" role="alert">{error}</p>
                <button className="btn btn--full" type="submit"><span>Verify and continue</span><Icon name="arrow" size={18} /></button>
                <button type="button" className="auth__back" onClick={() => setStep('phone')}>Change number</button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Drawer({ open, onClose, onAuth }) {
  const panel = useRef(null)
  useDialog(open, onClose, panel)
  const shop = [['Sale · up to 72% off', '#sale'], ['The Winter Edit', '#edit'], ['Women', '#women'], ['Men', '#men'], ['Couple looks', '#couple'], ['Lookbook', '#lookbook']]
  const help = [['90-minute delivery', '#delivery'], ['FAQs', '#faq'], ['Exchange & Returns', '#'], ['Shipping', '#'], ['Contact us', 'mailto:support@khushpehno.com']]
  const go = (fn) => () => { onClose(); fn && setTimeout(fn, 320) }
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.aside ref={panel} className="drawer" role="dialog" aria-modal="true" aria-label="Menu"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.5, ease }}>
            <div className="drawer__top">
              <p className="label">[ Menu ]</p>
              <button className="drawer__close" aria-label="Close menu" onClick={onClose}><Icon name="close" size={22} /></button>
            </div>
            <nav className="drawer__shop" aria-label="Shop">
              {shop.map(([t, h], i) => (
                <motion.a key={t} href={h} onClick={onClose} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease }}>
                  {t}<Icon name="arrow" size={20} />
                </motion.a>
              ))}
            </nav>
            <div className="drawer__quick">
              <button onClick={go(() => onAuth('wishlist'))}><Icon name="heart" size={20} /><span>Wishlist</span></button>
              <button onClick={go(() => onAuth('bag'))}><Icon name="bag" size={20} /><span>Bag</span></button>
            </div>
            <div className="drawer__help">
              <p className="label">[ Help ]</p>
              {help.map(([t, h]) => <a key={t} href={h} onClick={onClose}>{t}</a>)}
            </div>
            <div className="drawer__auth">
              <button className="btn btn--full" onClick={go(() => onAuth('account'))}><span>Log in or sign up</span><Icon name="arrow" size={18} /></button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
