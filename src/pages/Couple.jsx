import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { COUPLES, byId, inr, off } from '../data'
import { Icon, Label, Btn, Crumbs, SizePicker, Reveal } from '../components'
import { Accordion, Specs, DeliveryCheck, Reviews } from './Product'
import { useStore } from '../store'
import NotFound from './NotFound'

function LookCard({ c }) {
  const h = byId(c.her), m = byId(c.him)
  return (
    <Link to={`/couple/${c.slug}`} className={'lookcard' + (c.soldOut ? ' is-out' : '')}>
      <span className="lookcard__pair zoom"><img src={h.imgSm} alt={h.name} loading="lazy" /><img src={m.imgSm} alt={m.name} loading="lazy" />{c.soldOut && <span className="badge">Sold out</span>}</span>
      <b>{c.name}</b>
      <span className="muted">2 pieces · {c.pieces}</span>
      <span className="price"><b>{inr(c.price)}</b> <s>{inr(c.mrp)}</s> {!c.soldOut && <em>−{off(c)}%</em>}</span>
    </Link>
  )
}

export function CoupleList() {
  const live = COUPLES.filter((c) => !c.soldOut)
  return (
    <div className="page">
      <section className="wrap list-head">
        <Crumbs items={[['Home', '/'], ['Couple looks']]} />
        <div className="list-head__row"><h1 className="list-head__h">Couple looks</h1><p><b>{live.length} looks</b><span>Both pieces arrive in one order</span></p></div>
      </section>
      <section className="wrap looksgrid">
        {COUPLES.map((c, i) => <Reveal key={c.slug} delay={(i % 3) * 0.05}><LookCard c={c} /></Reveal>)}
      </section>
    </div>
  )
}

export default function CoupleLook() {
  const { slug } = useParams()
  const c = COUPLES.find((x) => x.slug === slug)
  const { add } = useStore()
  const [her, setHer] = useState('')
  const [him, setHim] = useState('')
  const [err, setErr] = useState('')
  useEffect(() => { setHer(''); setHim(''); setErr('') }, [slug])
  if (!c) return <NotFound />
  const h = byId(c.her), m = byId(c.him)
  const onAdd = () => {
    if (!her || !him) { setErr(!her ? 'Pick her size to add both' : 'Pick his size to add both'); return }
    setErr(''); add({ couple: c.slug, sizes: [her, him], name: c.name, her: c.her })
  }
  const acc = []
  if (c.desc) acc.push(['Description', <p key="d">{c.desc}</p>])
  if (h.details || m.details) acc.push(['Details', <div key="s" className="stack">{h.details && <><Label>Her · {h.name}</Label><Specs rows={h.details} /></>}{m.details && <><Label>Him · {m.name}</Label><Specs rows={m.details} /></>}</div>])
  if (c.care) acc.push(['Care', <div key="c">{c.care.map((t) => <p key={t}>{t}</p>)}</div>])
  acc.push(['Returns · 4 days', <p key="r">Return one or both pieces, unused with tags, within 4 days of delivery. Refunds are credited to your Khush Wallet after our quality check.</p>])
  const piece = (who, p, val, set) => (
    <div className="piece-box">
      <Link to={`/product/${p.slug}`} className="piece-box__head"><img src={p.imgSm} alt="" /><div><Label>For {who}</Label><b>{p.name}</b><span>{inr(p.price)} <s>{inr(p.mrp)}</s></span></div><Icon name="arrow" size={16} /></Link>
      {!c.soldOut && <SizePicker sizes={p.sizes} value={val} onChange={(s) => { set(s); setErr('') }} label={`${who === 'her' ? 'Her' : 'His'} size`} />}
    </div>
  )
  return (
    <div className="page">
      <section className="wrap pdp">
        <Crumbs items={[['Home', '/'], ['Couple looks', '/couple'], [c.name]]} />
        <div className="pdp__main">
          <div className="couple-photos">
            {[[h, 'HER'], [m, 'HIM']].map(([p, t]) => <div key={t} className="couple-photos__one"><img src={p.img} alt={p.name} /><span className="tagw">{t}</span>{c.soldOut && <span className="badge">Sold out</span>}</div>)}
          </div>
          <div className="pdp__info">
            <Label>Couple look · 2 pieces</Label>
            <h1 className="pdp__h">{c.name}</h1>
            <div className="pdp__price"><b>{inr(c.price)}</b><s>{inr(c.mrp)}</s><span className="pill">−{off(c)}%</span></div>
            <p className="muted small">Both pieces · inclusive of all taxes</p>
            {c.desc && <p className="lead">{c.desc}</p>}
            {piece('her', h, her, setHer)}
            {piece('him', m, him, setHim)}
            {err && <p className="field__err" role="alert">{err}</p>}
            {c.soldOut ? (
              <div className="soldout"><b>Both pieces are sold out in every size</b><span>Tap Notify me and we'll tell you the moment either piece is back.</span><Btn variant="ghost" icon="bell" full>Notify me</Btn></div>
            ) : (
              <>
                <DeliveryCheck both />
                <p className="muted small">Need only one piece? Tap it above to shop it alone.</p>
                <Btn full icon="bag" onClick={onAdd}>Add pair to bag · {inr(c.price)}</Btn>
              </>
            )}
            <Accordion items={acc} />
          </div>
        </div>
      </section>
      <section className="wrap"><Reviews /></section>
      <section className="sec sec--grey">
        <div className="wrap">
          <div className="shead"><div><Label>More couple looks</Label><h2 className="h2">Made to match</h2></div></div>
          <div className="looksgrid looksgrid--rail rail">{COUPLES.filter((x) => x.slug !== c.slug && !x.soldOut).map((x) => <LookCard key={x.slug} c={x} />)}</div>
        </div>
      </section>
    </div>
  )
}
