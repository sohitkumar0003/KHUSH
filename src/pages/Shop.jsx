import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { LIVE, PRODUCTS, CATEGORIES, EDIT, byId, img } from '../data'
import { Icon, Label, ProductCard, Crumbs, Btn, Reveal } from '../components'
import { Modal } from '../overlays'

const SORTS = [['popular', 'Popular'], ['new', 'Newest'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['off', 'Biggest discount']]
const PRICE = [['999', 'Under ₹999'], ['1499', 'Under ₹1,499'], ['1999', 'Under ₹1,999'], ['2000+', '₹2,000 and above']]
const SIZES = ['S', 'M', 'L', 'XL', 'XXL']
const POPULAR = [6, 14, 10, 5, 11, 16, 12, 9, 4, 8, 13, 15, 7, 2, 1, 3]

const sorters = {
  popular: (a, b) => POPULAR.indexOf(a.id) - POPULAR.indexOf(b.id),
  new: (a, b) => b.id - a.id,
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  off: (a, b) => (1 - a.price / a.mrp < 1 - b.price / b.mrp ? 1 : -1),
}

function Filters({ f, set, counts, onClear }) {
  const toggle = (k, v) => set(k, f[k] === v ? '' : v)
  return (
    <div className="filters">
      <div className="row-between filters__head"><span className="filters__t"><Icon name="filter" size={20} />Filters</span><button className="linkbtn" onClick={onClear}>Clear all</button></div>
      <fieldset><legend>Shop for</legend>
        <div className="chips">{[['', 'All'], ['women', 'Women'], ['men', 'Men']].map(([v, t]) => <button key={t} className={'chip' + (f.g === v ? ' is-on' : '')} onClick={() => set('g', v)}>{t}</button>)}</div>
      </fieldset>
      <fieldset><legend>Category</legend>
        {CATEGORIES.map((c) => <label key={c} className="check"><input type="checkbox" checked={f.cat === c} onChange={() => toggle('cat', c)} /><span>{c} ({counts[c] || 0})</span></label>)}
      </fieldset>
      <fieldset><legend>Size</legend>
        <div className="chips">{SIZES.map((s) => <button key={s} className={'chip chip--sq' + (f.size === s ? ' is-on' : '')} onClick={() => toggle('size', s)}>{s}</button>)}</div>
      </fieldset>
      <fieldset><legend>Price</legend>
        {PRICE.map(([v, t]) => <label key={v} className="check"><input type="radio" name="price" checked={f.max === v} onChange={() => toggle('max', v)} onClick={() => f.max === v && set('max', '')} /><span>{t}</span></label>)}
      </fieldset>
      <fieldset><legend>Discount</legend>
        {[['40', '40% off or more'], ['60', '60% off or more']].map(([v, t]) => <label key={v} className="check"><input type="checkbox" checked={f.off === v} onChange={() => toggle('off', v)} /><span>{t}</span></label>)}
      </fieldset>
    </div>
  )
}

/** Shared listing page for Shop all, Women, Men, Sale, the Winter Edit and search results. */
export default function Shop({ mode = 'all' }) {
  const [sp, setSp] = useSearchParams()
  const [sheet, setSheet] = useState(false)
  const [sortOpen, setSortOpen] = useState(false)
  const f = { g: sp.get('g') || '', cat: sp.get('cat') || '', size: sp.get('size') || '', max: sp.get('max') || '', off: sp.get('off') || '', sort: sp.get('sort') || (mode === 'sale' ? 'off' : mode === 'edit' ? 'new' : 'popular'), q: sp.get('q') || '' }
  const set = (k, v) => { const n = new URLSearchParams(sp); if (v) n.set(k, v); else n.delete(k); setSp(n, { replace: true }) }
  const clear = () => setSp(mode === 'search' ? { q: f.q } : {}, { replace: true })

  const base = mode === 'edit' ? EDIT : LIVE
  const searched = mode === 'search' ? base.filter((p) => (p.name + ' ' + p.cat + ' ' + p.gender).toLowerCase().includes(f.q.toLowerCase().trim())) : base
  const list = useMemo(() => searched
    .filter((p) => !f.g || p.gender === f.g)
    .filter((p) => !f.cat || p.cat === f.cat)
    .filter((p) => !f.size || p.sizes.includes(f.size))
    .filter((p) => !f.max || (f.max === '2000+' ? p.price >= 2000 : p.price < +f.max + 1))
    .filter((p) => !f.off || (1 - p.price / p.mrp) * 100 >= +f.off)
    .sort(sorters[f.sort]), [searched, f.g, f.cat, f.size, f.max, f.off, f.sort])
  const counts = useMemo(() => Object.fromEntries(CATEGORIES.map((c) => [c, searched.filter((p) => p.cat === c && (!f.g || p.gender === f.g)).length])), [searched, f.g])
  const sold = mode === 'all' && f.cat ? PRODUCTS.filter((p) => p.soldOut && p.cat === f.cat && (!f.g || p.gender === f.g)) : []
  const active = ['g', 'cat', 'size', 'max', 'off'].filter((k) => f[k]).length

  const title = mode === 'sale' ? 'Sale' : mode === 'edit' ? 'The Winter Edit' : mode === 'search' ? `“${f.q}”` : f.g === 'women' ? 'Women' : f.g === 'men' ? 'Men' : 'Shop all'

  if (mode === 'search' && searched.length === 0) {
    return (
      <div className="page">
        <section className="empty wrap">
          <Label>Search</Label>
          <h1 className="h2">Nothing for “{f.q}” yet</h1>
          <p className="lead">KHUSH makes dresses, skirts, tops, jackets, hoodies, cargos and couple looks. Try one of these instead.</p>
          <div className="chips chips--center">{['Dresses', 'Skirts', 'Jackets', 'Hoodies', 'Jeans'].map((t) => <Link key={t} className="chip" to={`/search?q=${t}`}>{t}</Link>)}<Link className="chip" to="/couple">Couple looks</Link></div>
        </section>
        <section className="sec sec--grey"><div className="wrap"><h2 className="h3">You might like</h2><div className="grid5 rail mt">{[11, 4, 16, 14, 6].map((id) => <ProductCard key={id} p={byId(id)} />)}</div></div></section>
      </div>
    )
  }

  return (
    <div className="page">
      {mode === 'sale' && (
        <section className="banner banner--black">
          <div className="wrap banner__in">
            <div><Label light>Winter sale · On now</Label><h1 className="banner__big">UP TO 72% OFF</h1><p className="lead lead--light">Winter prices across the KHUSH edit for women, men and couples. The sale price is already on every product, so there is no code to remember, and 90-minute delivery still applies.</p></div>
            <div className="banner__bands"><Label light>Shop by price</Label>{PRICE.slice(0, 3).map(([v, t]) => <button key={v} className={'band' + (f.max === v ? ' is-on' : '')} onClick={() => set('max', f.max === v ? '' : v)}>{t}<Icon name="arrow" size={20} /></button>)}</div>
          </div>
        </section>
      )}
      {mode === 'edit' && (
        <section className="edit-hero">
          <div className="edit-hero__photos">{[12, 9, 13, 6].map((id) => <img key={id} src={img(id)} alt="" />)}</div>
          <div className="edit-hero__shade" />
          <div className="wrap edit-hero__copy">
            <div><span className="pill pill--light">New collection · Out now</span><h1 className="edit-hero__h">The Winter Edit</h1></div>
            <p>Eight pieces for cold evenings out: a herringbone dress, a belted jacket, knit pullovers, a grey hoodie and a check midi skirt.</p>
          </div>
        </section>
      )}
      {mode !== 'sale' && mode !== 'edit' && (
        <section className="wrap list-head">
          <Crumbs items={[['Home', '/'], [mode === 'search' ? 'Search' : 'Shop', mode === 'search' ? null : '/shop'], ...(f.g && mode !== 'search' ? [[title]] : [])]} />
          <div className="list-head__row">
            <h1 className="list-head__h">{mode === 'search' ? <>Results for {title}</> : title}</h1>
            <p>{list.length === 0 && sold.length ? <><b>Sold out for now</b><span>Back with the next drop</span></> : <><b>{list.length} {list.length === 1 ? 'piece' : 'pieces'}</b><span>Every piece ready in 90 minutes</span></>}</p>
          </div>
        </section>
      )}

      <section className="wrap listing">
        <aside className="listing__side"><Filters f={f} set={set} counts={counts} onClear={clear} /></aside>
        <div className="listing__main">
          <div className="toolbar">
            <button className="toolbar__btn only-mobile" onClick={() => setSheet(true)}><Icon name="filter" size={16} />Filters{active ? ` · ${active}` : ''}</button>
            <span className="toolbar__count only-desktop">Showing {list.length} of {searched.length} pieces</span>
            <div className="sort">
              <button className="toolbar__btn" aria-expanded={sortOpen} onClick={() => setSortOpen(!sortOpen)}>Sort: {SORTS.find(([k]) => k === f.sort)[1]}<Icon name="down" size={16} /></button>
              {sortOpen && (
                <div className="sort__menu" role="listbox">
                  {SORTS.map(([k, t]) => <button key={k} role="option" aria-selected={f.sort === k} className={f.sort === k ? 'is-on' : ''} onClick={() => { set('sort', k); setSortOpen(false) }}>{t}{f.sort === k && <Icon name="check" size={16} />}</button>)}
                </div>
              )}
            </div>
          </div>
          {list.length === 0 && sold.length > 0 ? (
            <div className="soldout-list">
              <p className="lead">The {f.cat.toLowerCase()} drop sold out. It comes back with the next festive release.</p>
              <div className="grid4">{sold.map((p) => <ProductCard key={p.id} p={p} badge="sold" sizes="(max-width: 760px) 46vw, 20vw" />)}</div>
              <div className="btnrow mt"><Btn to="/couple">Shop couple looks</Btn><Btn variant="ghost" onClick={clear} icon={null}>See all pieces</Btn></div>
            </div>
          ) : list.length === 0 ? (
            <div className="none"><p className="lead">No pieces match these filters.</p><Btn variant="ghost" onClick={clear} icon="close">Clear filters</Btn></div>
          ) : (
            <div className="grid4">
              {list.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 0.04}><ProductCard p={p} badge={mode === 'sale' ? 'pct' : 'tag'} save={mode === 'sale'} sizes="(max-width: 760px) 46vw, 20vw" /></Reveal>
              ))}
              {mode === 'all' && !active && list.length > 6 && (
                <Link to="/sale" className="promo promo--sale"><Label light>Winter sale</Label><strong>UP TO 72% OFF</strong><span>The sale price is already on every product. No code needed.</span><b className="promo__cta">Shop the sale <Icon name="arrow" size={16} /></b></Link>
              )}
              {mode === 'all' && !active && list.length > 10 && (
                <Link to="/couple" className="promo promo--couple"><span className="promo__pair"><img src={img(10, true)} alt="" /><img src={img(16, true)} alt="" /></span><Label>Only on KHUSH</Label><strong>COUPLE LOOKS</strong><span>Matching pairs, both pieces in one order.</span></Link>
              )}
            </div>
          )}
          {list.length > 0 && <div className="list-end"><p>You've seen all {list.length} pieces</p><span /></div>}
        </div>
      </section>

      <Modal open={sheet} onClose={() => setSheet(false)} label="Filters">
        <Filters f={f} set={set} counts={counts} onClear={clear} />
        <div className="btnrow btnrow--2"><Btn variant="ghost" icon={null} onClick={clear}>Clear</Btn><Btn icon={null} onClick={() => setSheet(false)}>Show {list.length} pieces</Btn></div>
      </Modal>
    </div>
  )
}
