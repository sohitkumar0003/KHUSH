import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { MotionConfig } from 'motion/react'
import { Header, Footer, TrustStrip } from './components'
import { AuthModal, MenuDrawer, SearchOverlay, AddedDrawer } from './overlays'
import { useStore } from './store'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import CoupleLook, { CoupleList } from './pages/Couple'
import { Bag, Checkout, OrderPlaced, Track } from './pages/Orders'
import { MyOrders, Wallet, Profile, Addresses, ReturnRequest, Wishlist } from './pages/Account'
import { Help, Contact, About, Policy, Blog } from './pages/Info'
import NotFound from './pages/NotFound'
import { POLICIES } from './data'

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

const TITLES = { '/': 'KHUSH — Fashion at your door in 90 minutes', '/shop': 'Shop all', '/sale': 'Winter Sale · up to 72% off', '/winter-edit': 'The Winter Edit', '/couple': 'Couple looks', '/bag': 'Your bag', '/checkout': 'Checkout', '/wishlist': 'Wishlist', '/faqs': 'Help & FAQs', '/contact-us': 'Contact us', '/about-us': 'About KHUSH', '/blog': 'Blog' }

export default function App() {
  const lenis = useLenis()
  const { pathname, hash, search } = useLocation()
  const { ui } = useStore()
  const overlay = !!ui.auth || ui.menu || ui.search || !!ui.added

  useEffect(() => {
    if (hash) { const el = document.querySelector(hash); if (el) { setTimeout(() => (lenis.current ? lenis.current.scrollTo(el, { offset: -72 }) : el.scrollIntoView()), 60); return } }
    if (lenis.current) lenis.current.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0)
  }, [pathname, hash, lenis])
  useEffect(() => {
    const t = TITLES[pathname] || POLICIES.find((p) => p.path === pathname)?.title || (pathname.startsWith('/track/') ? 'Track your order' : pathname.startsWith('/order/') ? 'Order placed' : pathname.startsWith('/account') ? 'My account' : '')
    if (t) { document.title = pathname === '/' ? t : `${t} | KHUSH`; return }
    const id = setTimeout(() => {
      const h = document.querySelector('main h1')?.textContent?.trim()
      document.title = h ? `${h} | KHUSH` : 'KHUSH'
    }, 50)
    return () => clearTimeout(id)
  }, [pathname, search])
  useEffect(() => {
    const l = lenis.current
    if (overlay) { l?.stop(); document.documentElement.classList.add('is-locked') }
    else { l?.start(); document.documentElement.classList.remove('is-locked') }
  }, [overlay, lenis])

  const home = pathname === '/'
  const bare = pathname === '/checkout'
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip">Skip to content</a>
      <Header overlay={home} />
      <main id="main" className={home ? '' : 'main--inner'}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop mode="all" />} />
          <Route path="/sale" element={<Shop mode="sale" />} />
          <Route path="/winter-edit" element={<Shop mode="edit" />} />
          <Route path="/search" element={<Shop mode="search" />} />
          <Route path="/product/:slug" element={<Product />} />
          <Route path="/couple" element={<CoupleList />} />
          <Route path="/couple/:slug" element={<CoupleLook />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/bag" element={<Bag />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order/:id" element={<OrderPlaced />} />
          <Route path="/track/:id" element={<Track />} />
          <Route path="/account" element={<MyOrders />} />
          <Route path="/account/orders" element={<MyOrders />} />
          <Route path="/account/wallet" element={<Wallet />} />
          <Route path="/account/profile" element={<Profile />} />
          <Route path="/account/addresses" element={<Addresses />} />
          <Route path="/account/returns/:id" element={<ReturnRequest />} />
          <Route path="/faqs" element={<Help />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          {POLICIES.map((p) => <Route key={p.path} path={p.path} element={<Policy />} />)}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!bare && !home && <TrustStrip />}
      {!bare && <Footer />}
      <MenuDrawer />
      <SearchOverlay />
      <AddedDrawer />
      <AuthModal />
    </MotionConfig>
  )
}
