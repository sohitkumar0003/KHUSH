import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { byId, COUPLES } from './data'

const Ctx = createContext(null)

function useStored(key, initial) {
  const [v, setV] = useState(() => {
    try { const s = localStorage.getItem('khush:' + key); return s ? JSON.parse(s) : initial } catch { return initial }
  })
  useEffect(() => { try { localStorage.setItem('khush:' + key, JSON.stringify(v)) } catch { /* storage full or blocked */ } }, [key, v])
  return [v, setV]
}

export const DELIVERY_FEE = 49

/**
 * Front-end state for the demo site: bag, wishlist, sign-in, addresses and orders live in localStorage.
 * Swap these actions for real API calls when the KHUSH backend is connected.
 */
export function StoreProvider({ children }) {
  const [bag, setBag] = useStored('bag', [])
  const [wish, setWish] = useStored('wish', [])
  const [user, setUser] = useStored('user', null)
  const [addresses, setAddresses] = useStored('addresses', [])
  const [orders, setOrders] = useStored('orders', [])
  const [pincode, setPincode] = useStored('pincode', '')
  const [ui, setUi] = useState({ auth: null, menu: false, search: false, added: null, after: null })

  const openAuth = useCallback((reason = 'account', after = null) => setUi((u) => ({ ...u, auth: reason, after })), [])
  const closeAuth = useCallback(() => setUi((u) => ({ ...u, auth: null, after: null })), [])
  const setMenu = useCallback((menu) => setUi((u) => ({ ...u, menu })), [])
  const setSearch = useCallback((search) => setUi((u) => ({ ...u, search })), [])
  const closeAdded = useCallback(() => setUi((u) => ({ ...u, added: null })), [])

  const add = useCallback((line) => {
    setBag((b) => {
      const key = line.couple ? `c:${line.couple}:${line.sizes.join('/')}` : `p:${line.id}:${line.size}`
      const i = b.findIndex((x) => x.key === key)
      if (i >= 0) return b.map((x, k) => (k === i ? { ...x, qty: x.qty + 1 } : x))
      return [...b, { ...line, key, qty: 1 }]
    })
    setUi((u) => ({ ...u, added: line }))
  }, [setBag])
  const setQty = useCallback((key, qty) => setBag((b) => (qty < 1 ? b.filter((x) => x.key !== key) : b.map((x) => (x.key === key ? { ...x, qty } : x)))), [setBag])
  const remove = useCallback((key) => setBag((b) => b.filter((x) => x.key !== key)), [setBag])
  const toggleWish = useCallback((id) => setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])), [setWish])

  const lines = useMemo(() => bag.map((l) => {
    if (l.couple) {
      const c = COUPLES.find((x) => x.slug === l.couple)
      return { ...l, name: c.name + ' · couple look', img: byId(c.her).imgSm, price: c.price, mrp: c.mrp, variant: `Her ${l.sizes[0]} · Him ${l.sizes[1]}` }
    }
    const p = byId(l.id)
    return { ...l, name: p.name, img: p.imgSm, price: p.price, mrp: p.mrp, variant: `${p.colour || 'Size'} · ${l.size}`, slug: p.slug }
  }), [bag])
  const totals = useMemo(() => {
    const mrp = lines.reduce((s, l) => s + l.mrp * l.qty, 0)
    const price = lines.reduce((s, l) => s + l.price * l.qty, 0)
    return { mrp, price, save: mrp - price, count: lines.reduce((s, l) => s + l.qty, 0) }
  }, [lines])

  const signIn = useCallback((phone, name) => {
    setUser((u) => ({ phone, name: name || u?.name || '', email: u?.email || '', notify: u?.notify ?? { orders: true, drops: false } }))
    setUi((u) => {
      if (u.after) setTimeout(u.after, 0)
      return { ...u, auth: null, after: null }
    })
  }, [setUser])
  const signOut = useCallback(() => setUser(null), [setUser])
  const updateUser = useCallback((patch) => setUser((u) => ({ ...u, ...patch })), [setUser])

  const placeOrder = useCallback(({ address, delivery, payment }) => {
    const id = 'KH-' + String(10000 + Math.floor(Math.random() * 90000))
    const fee = delivery === '90' ? DELIVERY_FEE : 0
    const order = { id, at: Date.now(), lines, totals: { ...totals, fee, pay: totals.price + fee }, address, delivery, payment, status: 'placed' }
    setOrders((o) => [order, ...o])
    setBag([])
    return order
  }, [lines, totals, setOrders, setBag])
  const requestReturn = useCallback((id, req) => setOrders((o) => o.map((x) => (x.id === id ? { ...x, request: req } : x))), [setOrders])

  const value = {
    bag: lines, totals, add, setQty, remove, wish, toggleWish, user, signIn, signOut, updateUser,
    addresses, setAddresses, orders, placeOrder, requestReturn, pincode, setPincode,
    ui, openAuth, closeAuth, setMenu, setSearch, closeAdded,
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useStore = () => useContext(Ctx)

/** Minutes-based status for the live tracking demo (90-minute delivery). */
// Demo delivery time: 90-minute orders land 90 minutes after placing, standard orders after 3 days.
// The return or exchange window stays open for 4 days after delivery (KHUSH return policy).
export function returnWindow(order, now = Date.now()) {
  const deliveredAt = order.at + (order.delivery === '90' ? 90 * 60000 : 3 * 86400000)
  const closes = deliveredAt + 4 * 86400000
  const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
  if (now < deliveredAt) return { open: false, why: 'Returns and exchanges open once the order is delivered.', closes: fmt(closes) }
  if (now > closes) return { open: false, why: `The 4-day return window closed on ${fmt(closes)}.` }
  return { open: true, closes: fmt(closes) }
}

export function orderStage(order, now = Date.now()) {
  if (order.delivery !== '90') return 0
  const m = (now - order.at) / 60000
  return m < 12 ? 0 : m < 21 ? 1 : m < 90 ? 2 : 3
}
