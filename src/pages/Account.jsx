import { useState } from 'react'
import { Link, NavLink, useNavigate, useParams } from 'react-router-dom'
import { byId, inr } from '../data'
import { Icon, Label, Btn, Radio, Field, Empty, ProductCard, Price, WishButton } from '../components'
import { useStore, orderStage, returnWindow } from '../store'
import { useRequireUser } from './Orders'

const MENU = [['bag', 'My orders', '/account/orders'], ['heart', 'Wishlist', '/wishlist'], ['wallet', 'Khush Wallet', '/account/wallet'], ['pin', 'Saved addresses', '/account/addresses'], ['user', 'Profile', '/account/profile']]

function Shell({ title, children }) {
  const user = useRequireUser('account')
  const { signOut } = useStore()
  const nav = useNavigate()
  if (!user) return <div className="page"><Empty icon="user" title="Log in to see your account" text="Use your phone number and a one-time code. No password needed." /></div>
  const masked = `+91 ••••• ••${user.phone.slice(-3)}`
  return (
    <div className="page">
      <section className="wrap account">
        <aside className="account__menu">
          <h2 className="account__h">Account</h2>
          <p className="muted">{user.name ? `${user.name} · ` : ''}{masked}</p>
          <nav>
            {MENU.map(([i, t, to]) => <NavLink key={t} to={to}><Icon name={i} size={20} />{t}</NavLink>)}
            <button onClick={() => { signOut(); nav('/') }}><Icon name="logout" size={20} />Log out</button>
          </nav>
        </aside>
        <div className="account__main">
          <h1 className="account__title">{title}</h1>
          {children}
        </div>
      </section>
    </div>
  )
}

export function MyOrders() {
  const { orders } = useStore()
  return (
    <Shell title="My orders">
      {!orders.length ? (
        <Empty icon="bag" title="No orders yet" text="Orders you place on this device show up here."><Btn to="/shop">Start shopping</Btn></Empty>
      ) : orders.map((o) => {
        const live = o.delivery === '90' && orderStage(o) < 3
        const rw = returnWindow(o)
        const delivered = rw.open || !rw.closes
        return (
          <div key={o.id} className={'ordercard' + (live ? ' is-live' : '')}>
            <div className="row-between ordercard__head">
              <div><Label>Order #{o.id}</Label><p><span className={'status' + (live ? ' is-live' : '')}>{live ? 'On the way' : o.request ? `${o.request.type} requested` : delivered ? 'Delivered' : 'Placed'}</span> {new Date(o.at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} · {inr(o.totals.pay)}</p></div>
              <div className="btnrow">
                <Btn to={`/track/${o.id}`} variant={live ? 'solid' : 'ghost'}>Track</Btn>
                {!o.request && returnWindow(o).open && <Btn to={`/account/returns/${o.id}`} variant="ghost" icon="ret">Return or exchange</Btn>}
              </div>
            </div>
            {!o.request && <p className="muted small">{rw.open ? `Return or exchange until ${rw.closes}` : rw.why}</p>}
            {o.lines.map((l) => <div key={l.key} className="summary__item"><img src={l.img} alt="" /><div><b>{l.name}</b><span>{l.variant} · Qty {l.qty}</span></div><b>{inr(l.price * l.qty)}</b></div>)}
          </div>
        )
      })}
    </Shell>
  )
}

export function Wallet() {
  return (
    <Shell title="Khush Wallet">
      <div className="wallet"><Label light>Balance</Label><strong>₹0</strong><p>Refunds from returns and cancelled prepaid orders are credited here. Use the balance on your next order.</p></div>
      <div className="card"><h2 className="card__h">How the wallet works</h2>
        <ul className="bullets"><li>Approved returns are credited within 5–7 business days after our quality check.</li><li>Amounts paid online for cancelled items are credited here.</li><li>No cash refund or bank transfer unless required under applicable law.</li></ul>
        <Link to="/return-policy" className="inline">Read the return policy</Link>
      </div>
    </Shell>
  )
}

export function Profile() {
  const { user, updateUser } = useStore()
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [saved, setSaved] = useState(false)
  const [err, setErr] = useState('')
  const save = (e) => {
    e.preventDefault()
    if (email && !/^\S+@\S+\.\S+$/.test(email)) { setErr('Enter a valid email'); return }
    setErr(''); updateUser({ name: name.trim(), email: email.trim() }); setSaved(true); setTimeout(() => setSaved(false), 2500)
  }
  const n = user?.notify || { orders: true, drops: false }
  return (
    <Shell title="Profile">
      <div className="wallet wallet--row"><div><Label light>Khush Wallet</Label><strong>₹0</strong></div><Btn variant="light" to="/account/wallet">View wallet</Btn></div>
      <form className="card" onSubmit={save} noValidate>
        <h2 className="card__h">Personal details</h2>
        <div className="grid2">
          <Field label="Full name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Add your name" autoComplete="name" />
          <Field label="Mobile number" value={user ? `+91 ${user.phone}` : ''} readOnly />
        </div>
        <Field label="Email (optional)" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="For order receipts" error={err} autoComplete="email" />
        <div className="btnrow"><Btn type="submit">Save changes</Btn>{saved && <span className="green small" role="status">Saved</span>}</div>
      </form>
      <div className="card">
        <h2 className="card__h">Notifications</h2>
        {[['orders', 'Order updates', 'Packing, rider and delivery updates by SMS'], ['drops', 'New drops and sale alerts', 'One message when a new edit or sale goes live']].map(([k, t, s]) => (
          <label key={k} className="toggle-row"><span><b>{t}</b><span className="muted">{s}</span></span>
            <input type="checkbox" className="switch" checked={!!n[k]} onChange={(e) => updateUser({ notify: { ...n, [k]: e.target.checked } })} /></label>
        ))}
      </div>
      <div className="card card--row"><div className="grow"><b className="red">Delete account</b><span className="muted">Request deletion of your account and personal data. Our team replies within 24–48 hours.</span></div><Btn variant="danger" icon={null} href="mailto:support@khushpehno.com?subject=Delete%20my%20KHUSH%20account">Request deletion</Btn></div>
    </Shell>
  )
}

export function Addresses() {
  const { addresses, setAddresses } = useStore()
  const empty = { name: '', phone: '', line1: '', line2: '', pin: '', city: '', state: '', label: 'Home' }
  const [form, setForm] = useState(empty)
  const [adding, setAdding] = useState(false)
  const [errs, setErrs] = useState({})
  const save = (e) => {
    e.preventDefault()
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Enter the name on the doorbell'
    if (!/^[6-9]\d{9}$/.test(form.phone)) er.phone = 'Enter a valid 10-digit number'
    if (form.line1.trim().length < 3) er.line1 = 'Enter your flat and building'
    if (form.line2.trim().length < 3) er.line2 = 'Enter your area and street'
    if (!/^\d{6}$/.test(form.pin)) er.pin = 'Enter a 6-digit pincode'
    if (!form.city.trim()) er.city = 'Enter your city'
    if (!form.state.trim()) er.state = 'Enter your state'
    setErrs(er); if (Object.keys(er).length) return
    setAddresses([...addresses, { ...form, id: String(Date.now()), def: !addresses.length }]); setForm(empty); setAdding(false)
  }
  const fld = (k, label, extra = {}) => <Field label={label} value={form[k]} error={errs[k]} onChange={(e) => setForm({ ...form, [k]: k === 'phone' || k === 'pin' ? e.target.value.replace(/\D/g, '') : e.target.value })} {...extra} />
  return (
    <Shell title="Saved addresses">
      <div className="addr-grid">
        {addresses.map((a) => (
          <div key={a.id} className={'addr' + (a.def ? ' is-def' : '')}>
            <div className="row-between"><b><Icon name="home" size={18} /> {a.label}</b>{a.def && <span className="pill">Default</span>}</div>
            <p>{a.name}<br />{a.line1}, {a.line2}<br />{a.city}, {a.state} {a.pin}</p>
            <div className="btnrow">
              {!a.def && <button className="linkbtn" onClick={() => setAddresses(addresses.map((x) => ({ ...x, def: x.id === a.id })))}>Make default</button>}
              <button className="linkbtn" onClick={() => { if (window.confirm(`Remove the ${a.label} address (${a.line2}, ${a.city})?`)) { const rest = addresses.filter((x) => x.id !== a.id); if (a.def && rest[0]) rest[0] = { ...rest[0], def: true }; setAddresses(rest) } }}>Remove</button>
            </div>
          </div>
        ))}
        {!adding && <button className="addr addr--add" onClick={() => setAdding(true)}><Icon name="plus" size={28} />Add a new address</button>}
      </div>
      {adding && (
        <form className="card" onSubmit={save} noValidate>
          <h2 className="card__h">New address</h2>
          <div className="grid2">{fld('name', 'Full name', { placeholder: 'Name on the doorbell' })}{fld('phone', 'Mobile number', { placeholder: '10-digit number', inputMode: 'numeric', maxLength: 10 })}</div>
          {fld('line1', 'House, flat, building', { placeholder: 'Flat number and building name' })}
          {fld('line2', 'Area and street', { placeholder: 'Area, street, landmark' })}
          <div className="grid3">{fld('pin', 'Pincode', { placeholder: '6 digits', inputMode: 'numeric', maxLength: 6 })}{fld('city', 'City')}{fld('state', 'State')}</div>
          <div className="chips">{['Home', 'Work', 'Other'].map((l) => <button type="button" key={l} className={'chip' + (form.label === l ? ' is-on' : '')} onClick={() => setForm({ ...form, label: l })}>{l}</button>)}</div>
          <div className="btnrow"><Btn variant="ghost" icon={null} onClick={() => setAdding(false)}>Cancel</Btn><Btn type="submit">Save address</Btn></div>
        </form>
      )}
    </Shell>
  )
}

export function ReturnRequest() {
  const { id } = useParams()
  const { orders, requestReturn } = useStore()
  const o = orders.find((x) => x.id === id)
  const [type, setType] = useState('Exchange')
  const [line, setLine] = useState(o?.lines[0]?.key)
  const [size, setSize] = useState('')
  const [reason, setReason] = useState('Size too small')
  const [done, setDone] = useState(false)
  if (!o) return <Shell title="Return or exchange"><Empty icon="ret" title="Order not found" text="Pick an order from My orders."><Btn to="/account/orders">My orders</Btn></Empty></Shell>
  const win = returnWindow(o)
  if (!o.request && !win.open) return <Shell title="Return or exchange"><Empty icon="ret" title="Not open yet" text={`${win.why}${win.closes ? ` You can request one until ${win.closes}.` : ''}`}><Btn to="/account/orders">Back to my orders</Btn></Empty></Shell>
  const l = o.lines.find((x) => x.key === line)
  const p = l && !l.couple ? byId(l.id) : null
  if (done || o.request) {
    return (
      <Shell title="Request received">
        <div className="card"><Icon name="check" size={32} /><h2 className="card__h">{(o.request || { type }).type} requested for order #{o.id}</h2><p className="lead">Our team will arrange a pickup where service is available, or guide you through return shipping. Approved refunds go to your Khush Wallet within 5–7 business days after the quality check.</p><Btn to="/account/orders">Back to my orders</Btn></div>
      </Shell>
    )
  }
  return (
    <Shell title="Return or exchange">
      <p className="muted">Order #{o.id} · Open until {win.closes}. Items must be unused and with tags. One exchange per item.</p>
      <div className="card"><h2 className="card__h">1 · Item</h2>
        {o.lines.map((x) => <button key={x.key} className={'opt' + (line === x.key ? ' is-on' : '')} onClick={() => setLine(x.key)}><Radio on={line === x.key} /><img className="opt__img" src={x.img} alt="" /><span className="opt__t"><b>{x.name}</b><span>{x.variant}</span></span></button>)}
      </div>
      <div className="card"><h2 className="card__h">2 · What would you like?</h2>
        <div className="grid2">
          {[['Exchange', 'swap', 'Get a different size of the same piece'], ['Return', 'ret', 'Refund to your Khush Wallet after quality check']].map(([t, i, s]) => <button key={t} className={'opt' + (type === t ? ' is-on' : '')} onClick={() => setType(t)}><Radio on={type === t} /><Icon name={i} size={20} /><span className="opt__t"><b>{t}</b><span>{s}</span></span></button>)}
        </div>
        {type === 'Exchange' && p && (
          <div className="sizes"><div className="sizes__head"><span>New size</span></div><div className="sizes__row">{p.sizes.map((s) => <button key={s} disabled={s === l.size} className={'size' + (size === s ? ' is-on' : '')} onClick={() => setSize(s)}>{s}</button>)}</div></div>
        )}
      </div>
      <div className="card"><h2 className="card__h">3 · Reason</h2>
        {['Size too small', 'Size too big', 'Different from the photos', 'Quality not as expected', 'Damaged or wrong product', 'Changed my mind'].map((r) => <button key={r} className={'opt opt--plain' + (reason === r ? ' is-on' : '')} onClick={() => setReason(r)}><Radio on={reason === r} /><span>{r}</span></button>)}
        {reason === 'Damaged or wrong product' && <p className="note">Report damaged or wrong products within 48 hours of delivery and keep photos or a video ready for our team.</p>}
      </div>
      <Btn disabled={type === 'Exchange' && p && !size} onClick={() => { requestReturn(o.id, { type, line, size, reason, at: Date.now() }); setDone(true) }}>Request {type.toLowerCase()}</Btn>
    </Shell>
  )
}

export function Wishlist() {
  const user = useRequireUser('wishlist')
  const { wish, add, toggleWish } = useStore()
  const [sizes, setSizes] = useState({})
  if (!user) return <div className="page"><Empty icon="heart" title="Log in to see your wishlist" text="Save the pieces you love and see them on any device." /></div>
  const items = wish.map(byId).filter(Boolean)
  return (
    <div className="page">
      <section className="wrap list-head">
        <div className="list-head__row"><h1 className="list-head__h">Wishlist</h1><p><b>{items.length} {items.length === 1 ? 'piece' : 'pieces'} saved</b><span>Prices update as the sale changes</span></p></div>
      </section>
      {!items.length ? (
        <Empty icon="heart" title="Nothing saved yet" text="Tap the heart on any piece to save it here."><Btn to="/shop">Shop all</Btn></Empty>
      ) : (
        <section className="wrap grid4 wishgrid">
          {items.map((p) => (
            <div key={p.id} className="wishcard">
              <Link to={`/product/${p.slug}`} className="pcard__media"><img src={p.imgSm} alt={p.name} loading="lazy" />{p.soldOut && <span className="badge">Sold out</span>}</Link>
              <WishButton id={p.id} />
              <b>{p.name}</b>
              <Price p={p} />
              {p.soldOut ? <Btn variant="ghost" icon="bell" full>Notify me</Btn> : (
                <div className="wishcard__add">
                  <select value={sizes[p.id] || ''} onChange={(e) => setSizes({ ...sizes, [p.id]: e.target.value })} aria-label={`Size for ${p.name}`}>
                    <option value="">Size</option>{p.sizes.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <Btn icon="bag" disabled={!sizes[p.id]} onClick={() => { add({ id: p.id, size: sizes[p.id] }); toggleWish(p.id) }}>Move to bag</Btn>
                </div>
              )}
            </div>
          ))}
        </section>
      )}
      <section className="sec sec--grey"><div className="wrap"><Label>Picked for you</Label><h2 className="h2">You might like</h2><div className="grid5 rail mt">{[11, 4, 16, 14, 13].map((id) => <ProductCard key={id} p={byId(id)} />)}</div></div></section>
    </div>
  )
}
