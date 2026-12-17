import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { inr, byId, ninetyMin } from '../data'
import { Icon, Label, Btn, Radio, Field, Empty, ProductCard, ease } from '../components'
import { useStore, DELIVERY_FEE, orderStage } from '../store'

export function useRequireUser(reason) {
  const { user, openAuth } = useStore()
  useEffect(() => { if (!user) openAuth(reason) }, [user, openAuth, reason])
  return user
}

function Summary({ cta, onCta, fee, showItems, note, disabled }) {
  const { bag, totals } = useStore()
  return (
    <aside className="summary">
      <h2 className="summary__h">Order summary</h2>
      {showItems && bag.map((l) => (
        <div key={l.key} className="summary__item"><img src={l.img} alt="" /><div><b>{l.name}</b><span>{l.variant} · Qty {l.qty}</span></div><b>{inr(l.price * l.qty)}</b></div>
      ))}
      <dl className="summary__rows">
        <div><dt>Total MRP</dt><dd>{inr(totals.mrp)}</dd></div>
        <div><dt>Discount on MRP</dt><dd className="green">−{inr(totals.save)}</dd></div>
        <div><dt>Delivery</dt><dd>{fee == null ? 'Shown at checkout' : fee ? inr(fee) : 'Free'}</dd></div>
        <div className="summary__total"><dt>Total to pay</dt><dd>{inr(totals.price + (fee || 0))}</dd></div>
      </dl>
      {totals.save > 0 && <p className="summary__save">You save {inr(totals.save)} on this order</p>}
      {note && <p className="muted small">{note}</p>}
      {cta && <Btn full onClick={onCta} disabled={disabled}>{cta}</Btn>}
    </aside>
  )
}

function PayBar({ label, onClick, total }) {
  return (
    <div className="stickybar only-mobile">
      <div className="stickybar__total"><b>{inr(total)}</b><span>Incl. all taxes</span></div>
      <Btn onClick={onClick}>{label}</Btn>
    </div>
  )
}

export function Bag() {
  const { bag, totals, setQty, remove, toggleWish, user, openAuth } = useStore()
  const nav = useNavigate()
  const checkout = () => (user ? nav('/checkout') : openAuth('checkout', () => nav('/checkout')))
  if (!bag.length) {
    return (
      <div className="page">
        <Empty icon="bag" title="Your bag is empty" text="Pieces you add show up here. The Winter Sale is on, with up to 72% off and 90-minute delivery.">
          <Btn to="/sale">Shop the sale</Btn><Btn variant="ghost" to="/wishlist">View wishlist</Btn>
        </Empty>
        <section className="sec sec--grey"><div className="wrap"><Label>Biggest price drops</Label><h2 className="h2">Start with these</h2><div className="grid5 rail mt">{[11, 4, 10, 16, 12].map((id) => <ProductCard key={id} p={byId(id)} badge="pct" />)}</div></div></section>
      </div>
    )
  }
  return (
    <div className="page page--grey">
      <section className="wrap bagpage">
        <div className="list-head__row"><h1 className="list-head__h">Your bag</h1><p><b>{totals.count} {totals.count === 1 ? 'piece' : 'pieces'}</b></p></div>
        <div className="checkout">
          <div className="checkout__main">
            <div className="note note--black"><Icon name="bolt" size={20} />Order now and pieces can reach serviceable pincodes in 90 minutes.</div>
            {bag.map((l) => (
              <motion.div layout key={l.key} className="line" exit={{ opacity: 0 }}>
                <Link to={l.couple ? `/couple/${l.couple}` : `/product/${l.slug}`}><img src={l.img} alt="" /></Link>
                <div className="line__body">
                  <b>{l.name}</b><span className="muted">{l.variant}</span>
                  <span className="price"><b>{inr(l.price)}</b> <s>{inr(l.mrp)}</s> <em>−{Math.round((1 - l.price / l.mrp) * 100)}%</em></span>
                  <div className="line__ctl">
                    <div className="qty" role="group" aria-label="Quantity">
                      <button aria-label="Decrease" onClick={() => setQty(l.key, l.qty - 1)}><Icon name="minus" size={16} /></button>
                      <span>{l.qty}</span>
                      <button aria-label="Increase" onClick={() => setQty(l.key, l.qty + 1)}><Icon name="plus" size={16} /></button>
                    </div>
                    {!l.couple && <button className="linkbtn" onClick={() => { if (user) { toggleWish(l.id); remove(l.key) } else openAuth('wishlist', () => { toggleWish(l.id); remove(l.key) }) }}>Move to wishlist</button>}
                    <button className="linkbtn" onClick={() => remove(l.key)}>Remove</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <Summary cta="Checkout" onCta={checkout} note="Delivery fee depends on your pincode. Cash on delivery is available at the next step." />
        </div>
      </section>
      <PayBar label="Checkout" onClick={checkout} total={totals.price} />
    </div>
  )
}

function Steps({ step }) {
  return (
    <div className="steps-bar wrap">
      {['Bag', 'Address & delivery', 'Payment'].map((s, i) => (
        <span key={s} className={i < step ? 'is-done' : i === step ? 'is-on' : ''}><i>{i < step ? <Icon name="check" size={14} /> : i + 1}</i>{s}</span>
      ))}
    </div>
  )
}

export function Checkout() {
  const user = useRequireUser('checkout')
  const { bag, totals, addresses, setAddresses, placeOrder } = useStore()
  const nav = useNavigate()
  const [step, setStep] = useState(1)
  const [addrId, setAddrId] = useState(addresses.find((a) => a.def)?.id || addresses[0]?.id || '')
  const [adding, setAdding] = useState(!addresses.length)
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', line1: '', line2: '', pin: '', city: '', state: '', label: 'Home' })
  const [errs, setErrs] = useState({})
  const [delivery, setDelivery] = useState('90')
  const [pay, setPay] = useState('upi')
  const addr = addresses.find((a) => a.id === addrId)
  const fast = addr ? ninetyMin(addr.pin) : false
  const fee = delivery === '90' && fast ? DELIVERY_FEE : 0
  useEffect(() => { setDelivery(fast ? '90' : 'std') }, [fast])
  if (!user) return <div className="page"><Empty icon="lock" title="Log in to check out" text="We use your phone number for delivery updates." /></div>
  if (!bag.length) return <div className="page"><Empty icon="bag" title="Your bag is empty" text="Add a few pieces before checking out."><Btn to="/shop">Shop all</Btn></Empty></div>
  const saveAddress = (e, next) => {
    e?.preventDefault()
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Enter the name on the doorbell'
    if (!/^[6-9]\d{9}$/.test(form.phone)) er.phone = 'Enter a valid 10-digit number'
    if (form.line1.trim().length < 3) er.line1 = 'Enter your flat and building'
    if (form.line2.trim().length < 3) er.line2 = 'Enter your area and street'
    if (!/^\d{6}$/.test(form.pin)) er.pin = 'Enter a 6-digit pincode'
    if (!form.city.trim()) er.city = 'Enter your city'
    if (!form.state.trim()) er.state = 'Enter your state'
    setErrs(er)
    if (Object.keys(er).length) return
    const a = { ...form, id: String(Date.now()), def: !addresses.length }
    setAddresses([...addresses, a]); setAddrId(a.id); setAdding(false)
    if (next) setStep(2)
  }
  const toPayment = () => {
    if (adding) { saveAddress(null, true); setTimeout(() => document.querySelector('.field__box:has([aria-invalid="true"])')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 50); return }
    if (addr) setStep(2)
  }
  const fld = (k, label, extra = {}) => <Field label={label} value={form[k]} error={errs[k]} onChange={(e) => setForm({ ...form, [k]: k === 'phone' || k === 'pin' ? e.target.value.replace(/\D/g, '') : e.target.value })} {...extra} />
  const place = () => { const o = placeOrder({ address: addr, delivery: fee ? '90' : 'std', payment: pay }); nav(`/order/${o.id}`, { replace: true }) }
  return (
    <div className="page page--grey">
      <Steps step={step} />
      <section className="wrap checkout">
        <div className="checkout__main">
          {step === 1 ? (
            <>
              <div className="card">
                <h2 className="card__h">Delivery address</h2>
                {addresses.map((a) => (
                  <button key={a.id} className={'opt' + (addrId === a.id ? ' is-on' : '')} onClick={() => { setAddrId(a.id); setAdding(false) }}>
                    <Radio on={addrId === a.id} /><Icon name="home" size={20} />
                    <span className="opt__t"><b>{a.label} · {a.name}</b><span>{a.line1}, {a.line2}, {a.city} {a.pin}</span></span>
                  </button>
                ))}
                {!adding && <button className="opt opt--add" onClick={() => setAdding(true)}><Icon name="plus" size={18} />Add a new address</button>}
                {adding && (
                  <form className="addr-form" onSubmit={saveAddress} noValidate>
                    <Label>New address</Label>
                    <div className="grid2">{fld('name', 'Full name', { placeholder: 'Name on the doorbell', autoComplete: 'name' })}{fld('phone', 'Mobile number', { placeholder: '10-digit number', inputMode: 'numeric', maxLength: 10 })}</div>
                    {fld('line1', 'House, flat, building', { placeholder: 'Flat number and building name' })}
                    {fld('line2', 'Area and street', { placeholder: 'Area, street, landmark' })}
                    <div className="grid3">{fld('pin', 'Pincode', { placeholder: '6 digits', inputMode: 'numeric', maxLength: 6 })}{fld('city', 'City')}{fld('state', 'State')}</div>
                    <div className="chips">{['Home', 'Work', 'Other'].map((l) => <button type="button" key={l} className={'chip' + (form.label === l ? ' is-on' : '')} onClick={() => setForm({ ...form, label: l })}>{l}</button>)}</div>
                    <div className="btnrow">{addresses.length > 0 && <Btn variant="ghost" icon={null} onClick={() => setAdding(false)}>Cancel</Btn>}<Btn type="submit">Save address</Btn></div>
                  </form>
                )}
              </div>
              {addr && (
                <div className="card">
                  <h2 className="card__h">Delivery</h2>
                  <button className={'opt' + (delivery === '90' ? ' is-on' : '')} disabled={!fast} onClick={() => setDelivery('90')}>
                    <Radio on={delivery === '90'} /><Icon name="bolt" size={20} />
                    <span className="opt__t"><b>90-minute delivery</b><span>{fast ? 'Packed at a store near you and tracked live' : `Not live in ${addr.pin} yet`}</span></span><b>{inr(DELIVERY_FEE)}</b>
                  </button>
                  <button className={'opt' + (delivery === 'std' ? ' is-on' : '')} onClick={() => setDelivery('std')}>
                    <Radio on={delivery === 'std'} /><Icon name="truck" size={20} />
                    <span className="opt__t"><b>Standard delivery</b><span>Usually 3–7 business days</span></span><b className="green">Free</b>
                  </button>
                </div>
              )}
              <div className="only-desktop"><Btn full disabled={!addr && !adding} onClick={toPayment}>Continue to payment</Btn></div>
            </>
          ) : (
            <>
              <div className="card card--row"><Icon name="home" size={20} /><div className="grow"><b>{addr.label} · {addr.line2}, {addr.city} {addr.pin}</b><span className="muted">{fee ? '90-minute delivery' : 'Standard delivery · 3–7 business days'}</span></div><button className="linkbtn" onClick={() => setStep(1)}>Change</button></div>
              <div className="card">
                <h2 className="card__h">Payment method</h2>
                {[['upi', 'phone', 'UPI', 'Pay with any UPI app'], ['card', 'card', 'Debit or credit card', 'Visa, Mastercard, RuPay'], ['net', 'bank', 'Net banking', 'All major banks'], ['wallet', 'wallet', 'Wallets', 'Pay with a supported wallet'], ['cod', 'cash', 'Cash on delivery', 'Pay in cash or UPI when it arrives']].map(([k, i, t, s]) => (
                  <button key={k} className={'opt' + (pay === k ? ' is-on' : '')} onClick={() => setPay(k)}><Radio on={pay === k} /><Icon name={i} size={20} /><span className="opt__t"><b>{t}</b><span>{s}</span></span></button>
                ))}
                <p className="muted small"><Icon name="lock" size={14} /> {pay === 'cod' ? 'You pay when the order reaches you.' : 'You will complete the payment on our payment partner’s secure page. KHUSH never stores your card details.'}</p>
              </div>
              <div className="only-desktop"><Btn full onClick={place}>{pay === 'cod' ? 'Place order' : `Pay ${inr(totals.price + fee)}`}</Btn></div>
            </>
          )}
        </div>
        <Summary showItems fee={addr ? fee : null} note="By placing this order you agree to the KHUSH Terms and Refund policy." />
      </section>
      {step === 1
        ? <PayBar label="Continue" total={totals.price + fee} onClick={toPayment} />
        : <PayBar label={pay === 'cod' ? 'Place order' : 'Pay now'} total={totals.price + fee} onClick={place} />}
    </div>
  )
}

export function OrderPlaced() {
  const { id } = useParams()
  const { orders } = useStore()
  const o = orders.find((x) => x.id === id)
  if (!o) return <div className="page"><Empty icon="bag" title="Order not found" text="Open My orders to see every order on this device."><Btn to="/account/orders">My orders</Btn></Empty></div>
  return (
    <div className="page page--grey">
      <section className="wrap checkout placed">
        <motion.div className="placed__card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}>
          <motion.span className="placed__tick" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.25, type: 'spring', stiffness: 260, damping: 18 }}><Icon name="check" size={44} /></motion.span>
          <Label light>Order #{o.id}</Label>
          <h1 className="placed__h">Order placed</h1>
          <p className="lead lead--light">Thank you. Your order is being packed. {o.delivery === '90' ? 'It can reach you in about 90 minutes.' : 'Standard delivery usually takes 3–7 business days.'}</p>
          <div className="btnrow"><Btn variant="light" to={`/track/${o.id}`}>Track order live</Btn><Btn variant="ghost-light" to="/shop">Continue shopping</Btn></div>
        </motion.div>
        <aside className="summary">
          <h2 className="summary__h">Order details</h2>
          {o.lines.map((l) => <div key={l.key} className="summary__item"><img src={l.img} alt="" /><div><b>{l.name}</b><span>{l.variant} · Qty {l.qty}</span></div><b>{inr(l.price * l.qty)}</b></div>)}
          <dl className="summary__rows">
            <div><dt>Payment</dt><dd>{{ upi: 'UPI', card: 'Card', net: 'Net banking', wallet: 'Wallet', cod: 'Cash on delivery' }[o.payment]}</dd></div>
            <div><dt>Delivery</dt><dd>{o.delivery === '90' ? `90-minute · ${inr(DELIVERY_FEE)}` : 'Standard · Free'}</dd></div>
            <div><dt>Address</dt><dd>{o.address.label} · {o.address.pin}</dd></div>
            <div className="summary__total"><dt>{o.payment === 'cod' ? 'To pay on delivery' : 'Total'}</dt><dd>{inr(o.totals.pay)}</dd></div>
          </dl>
        </aside>
      </section>
    </div>
  )
}

const STAGES = ['Order placed', 'Packed at the store', 'Out for delivery', 'Delivered']

export function Track() {
  const { id } = useParams()
  const { orders } = useStore()
  const o = orders.find((x) => x.id === id)
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 15000); return () => clearInterval(t) }, [])
  if (!o) return <div className="page"><Empty icon="truck" title="Order not found" text="Open My orders to see every order on this device."><Btn to="/account/orders">My orders</Btn></Empty></div>
  const stage = orderStage(o, now)
  const left = Math.max(0, Math.round(90 - (now - o.at) / 60000))
  const times = [0, 12, 21, 90].map((m) => new Date(o.at + m * 60000).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }))
  return (
    <div className="page">
      <section className="track">
        <div className="track__map" aria-hidden="true">
          <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">
            <rect width="600" height="600" fill="#e6e6e3" />
            {[[0, 120, 600, 16], [0, 330, 600, 22], [0, 470, 600, 10], [150, 0, 14, 600], [390, 0, 20, 600], [520, 0, 10, 600]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#fff" />)}
            {[[30, 30, 100, 70], [180, 160, 180, 140], [430, 30, 80, 70], [30, 370, 100, 80], [430, 370, 80, 80], [180, 500, 180, 80]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#dcdcd8" />)}
            <path d="M157 560 L157 341 L400 341 L400 128 L560 128" fill="none" stroke="#0b0b0b" strokeWidth="5" strokeDasharray="14 10" />
          </svg>
          <span className="pinlabel" style={{ left: '22%', top: '88%' }}><Icon name="bag" size={14} />KHUSH store</span>
          {o.delivery === '90' && stage < 3 && <motion.span className="pinlabel pinlabel--dark" style={{ left: '58%', top: '52%' }} animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 2 }}><Icon name="bolt" size={14} />Rider</motion.span>}
          <span className="pinlabel" style={{ left: '82%', top: '14%' }}><Icon name="home" size={14} />{o.address.label}</span>
        </div>
        <div className="track__panel">
          <Label>Order #{o.id}</Label>
          {o.delivery === '90' ? <h1 className="track__h">{stage === 3 ? 'Delivered' : `${left} min`}</h1> : <h1 className="track__h">Standard</h1>}
          <p className="lead">{o.delivery === '90' ? (stage === 3 ? 'Your order has reached you.' : 'Your order is on the way.') : 'Your order is being packed. You will get tracking details by SMS once it ships.'}</p>
          <div className="progress">{STAGES.map((s, i) => <span key={s} className={i <= stage ? 'is-on' : ''} />)}</div>
          <ol className="timeline">
            {STAGES.map((s, i) => (
              <li key={s} className={i < stage ? 'is-done' : i === stage ? 'is-on' : ''}><i>{i < stage ? <Icon name="check" size={12} /> : i === stage ? <Icon name="bolt" size={12} /> : null}</i><b>{s}</b><span>{o.delivery === '90' ? (i === 3 ? `by ${times[3]}` : i <= stage ? times[i] : '') : ''}</span></li>
            ))}
          </ol>
          <a className="opt" href="https://wa.me/917303843137" target="_blank" rel="noreferrer"><Icon name="chat" size={20} /><span className="opt__t"><b>Need help with this order?</b><span>Message KHUSH support on WhatsApp</span></span><Icon name="arrow" size={16} /></a>
          <Label>In this order</Label>
          {o.lines.map((l) => <div key={l.key} className="summary__item"><img src={l.img} alt="" /><div><b>{l.name}</b><span>{l.variant} · Qty {l.qty}</span></div><b>{inr(l.price * l.qty)}</b></div>)}
        </div>
      </section>
    </div>
  )
}
