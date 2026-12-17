import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { bySlug, LIVE, inr, off, ninetyMin, COUPLES } from '../data'
import { Icon, Label, Btn, Crumbs, ProductCard, SizePicker, WishButton, ease } from '../components'
import { SizeChart } from '../overlays'
import { useStore } from '../store'
import NotFound from './NotFound'

export function Accordion({ items, initial = 0 }) {
  const [open, setOpen] = useState(initial)
  return (
    <div className="acc">
      {items.map(([t, body], i) => (
        <div className="acc__item" key={t}>
          <button className="acc__q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{t}<Icon name={open === i ? 'minus' : 'plus'} size={18} /></button>
          <AnimatePresence initial={false}>
            {open === i && <motion.div className="acc__a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease }}><div>{body}</div></motion.div>}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

export function Specs({ rows }) {
  return <dl className="specs">{rows.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
}

export function DeliveryCheck({ both }) {
  const { pincode, setPincode } = useStore()
  const [pin, setPin] = useState(pincode)
  const [checked, setChecked] = useState(pincode)
  const [pinErr, setPinErr] = useState('')
  const ok = ninetyMin(checked)
  return (
    <div className="delivery-box">
      <form className="delivery-box__form" onSubmit={(e) => { e.preventDefault(); if (/^[1-9]\d{5}$/.test(pin)) { setChecked(pin); setPincode(pin); setPinErr('') } else setPinErr('Enter a valid 6-digit pincode') }}>
        <Icon name="pin" size={18} />
        <input inputMode="numeric" maxLength={6} value={pin} onChange={(e) => { setPin(e.target.value.replace(/\D/g, '')); setPinErr('') }} placeholder="Enter pincode" aria-label="Pincode" aria-invalid={!!pinErr} />
        <button type="submit">Check</button>
      </form>
      {pinErr && <p className="field__err" role="alert">{pinErr}</p>}
      {checked && (ok ? (
        <div className="dopt is-on"><Icon name="bolt" size={18} /><div><b>{both ? 'Both pieces in 90 minutes' : '90-minute delivery'} to {checked}</b><span>Packed at a store near you · ₹49 delivery fee</span></div></div>
      ) : (
        <div className="dopt dopt--no"><Icon name="close" size={18} /><div><b>90-minute delivery isn't live in {checked} yet</b><span>Standard delivery is available, usually in 3–7 business days.</span></div></div>
      ))}
      {!checked && <div className="dopt"><Icon name="bolt" size={18} /><div><b>90-minute delivery in serviceable pincodes</b><span>Add your pincode to check your area.</span></div></div>}
      <div className="dopt"><Icon name="truck" size={18} /><div><b>Standard delivery across India</b><span>Processed in 1–2 business days</span></div></div>
    </div>
  )
}

function NotifyMe({ id }) {
  const { user, openAuth } = useStore()
  const key = 'khush:notify'
  const [on, setOn] = useState(() => JSON.parse(localStorage.getItem(key) || '[]').includes(id))
  const save = () => { const l = JSON.parse(localStorage.getItem(key) || '[]'); if (!l.includes(id)) localStorage.setItem(key, JSON.stringify([...l, id])); setOn(true) }
  if (on) return <p className="note"><Icon name="check" size={18} />We'll message you{user?.phone ? ` on +91 ${user.phone}` : ''} when it's back.</p>
  return <Btn variant="ghost" icon="bell" full onClick={() => (user ? save() : openAuth('notify', save))}>Notify me</Btn>
}

export function Reviews() {
  return (
    <div className="reviews">
      <div><Label>Ratings & reviews</Label><h3 className="h3">No reviews yet</h3><p className="muted">Bought this? Tell other shoppers how it fits and feels.</p></div>
      <div className="reviews__stars" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" size={24} />)}</div>
    </div>
  )
}

export default function Product() {
  const { slug } = useParams()
  const p = bySlug(slug)
  const { add } = useStore()
  const [size, setSize] = useState('')
  const [err, setErr] = useState('')
  const [shot, setShot] = useState(0)
  const [chart, setChart] = useState(false)
  useEffect(() => { setSize(''); setErr(''); setShot(0) }, [slug])
  if (!p) return <NotFound />
  const shots = ['50% 30%', '50% 18%', '50% 55%', '50% 80%']
  const withIt = LIVE.filter((x) => x.gender === p.gender && x.cat !== p.cat && x.id !== p.id).slice(0, 5)
  const look = COUPLES.find((c) => c.her === p.id || c.him === p.id)
  const onAdd = () => { if (!size) { setErr('Pick a size to add this to your bag'); return } setErr(''); add({ id: p.id, size }) }
  const acc = []
  if (p.details) acc.push(['Details', <Specs key="d" rows={p.details} />])
  if (p.care) acc.push(['Care', <p key="c">{p.care}</p>])
  acc.push(['Returns · 4 days', <p key="r">Return or exchange within 4 days of delivery, unused and with tags. Refunds are credited to your Khush Wallet after our quality check. <Link to="/return-policy" className="inline">Read the return policy</Link></p>])

  return (
    <div className="page">
      <section className="wrap pdp">
        <Crumbs items={[['Home', '/'], [p.gender === 'women' ? 'Women' : 'Men', `/shop?g=${p.gender}`], [p.cat, `/shop?g=${p.gender}&cat=${encodeURIComponent(p.cat)}`], [p.name]]} />
        <div className="pdp__main">
          <div className="pdp__gallery">
            <div className="pdp__thumbs">
              {shots.map((pos, i) => <button key={pos} className={'pdp__thumb' + (shot === i ? ' is-on' : '')} onClick={() => setShot(i)} aria-label={`Photo ${i + 1}`}><img src={p.imgSm} alt="" style={{ objectPosition: pos, transform: i ? 'scale(1.6)' : 'none' }} /></button>)}
            </div>
            <div className="pdp__photo">
              <AnimatePresence mode="wait">
                <motion.img key={shot} src={p.img} alt={p.name} style={{ objectPosition: shots[shot], transform: shot ? 'scale(1.6)' : 'none' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
              </AnimatePresence>
              {!p.soldOut && <span className="tag90 tag90--lg"><Icon name="bolt" size={14} /> 90 MIN DELIVERY</span>}
            </div>
          </div>
          <div className="pdp__info">
            <Label>{p.gender === 'women' ? 'Women' : 'Men'} · {p.cat}</Label>
            <h1 className="pdp__h">{p.name}</h1>
            <div className="pdp__price"><b>{inr(p.price)}</b><s>{inr(p.mrp)}</s><span className="pill">−{off(p)}%</span></div>
            <p className="muted small">Inclusive of all taxes</p>
            {p.desc && <p className="lead">{p.desc}</p>}
            {p.colour && <p className="pdp__colour">Colour: <b>{p.colour}</b></p>}
            {p.soldOut ? (
              <div className="soldout"><b>Sold out in every size</b><span>Tap Notify me and we'll tell you the moment it's back.</span><NotifyMe id={p.id} /></div>
            ) : (
              <>
                <SizePicker sizes={p.sizes} value={size} onChange={(s) => { setSize(s); setErr('') }} error={err} chart={!!p.chart} onChart={() => setChart(true)} />
                <DeliveryCheck />
                <div className="pdp__ctas">
                  <Btn full onClick={onAdd} icon="bag">Add to bag</Btn>
                  <WishButton id={p.id} className="iconbtn iconbtn--lg" size={22} />
                </div>
              </>
            )}
            {look && !look.soldOut && <Link to={`/couple/${look.slug}`} className="pdp__look"><Icon name="heart" size={18} />Part of the couple look <b>{look.name}</b><Icon name="arrow" size={16} /></Link>}
            <Accordion items={acc} />
          </div>
        </div>
      </section>
      <section className="wrap"><Reviews /></section>
      {!p.soldOut && (
        <section className="sec">
          <div className="wrap">
            <div className="shead"><div><Label>Complete the look</Label><h2 className="h2">Wear it with</h2></div></div>
            <div className="grid5 rail">{withIt.map((x) => <ProductCard key={x.id} p={x} />)}</div>
          </div>
        </section>
      )}
      {!p.soldOut && (
        <div className="stickybar only-mobile">
          <WishButton id={p.id} className="iconbtn iconbtn--lg" size={20} />
          <Btn full onClick={onAdd} icon="bag">Add to bag · {inr(p.price)}</Btn>
        </div>
      )}
      <SizeChart open={chart} onClose={() => setChart(false)} p={p} />
    </div>
  )
}
