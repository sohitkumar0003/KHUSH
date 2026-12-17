import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HELP, POLICIES, BLOG, CONTACT, img } from '../data'
import { Icon, Label, Btn, Crumbs, Faq, Field, Reveal } from '../components'

export function Help() {
  const [q, setQ] = useState('')
  const [topic, setTopic] = useState('')
  const topics = [['bag', 'Orders', 'Track or cancel'], ['truck', 'Delivery', 'Times and charges'], ['ret', 'Returns', '4-day window'], ['wallet', 'Refunds', 'Khush Wallet'], ['card', 'Payments', 'UPI, cards, COD']]
  const items = useMemo(() => HELP.filter(([t, qq, a]) => (!topic || t === topic) && (qq + ' ' + a).toLowerCase().includes(q.toLowerCase())).map(([t, qq, a]) => [qq, a, t]), [q, topic])
  return (
    <div className="page">
      <section className="banner banner--black">
        <div className="wrap">
          <Label light>Help centre</Label>
          <h1 className="banner__big">How can we help?</h1>
          <label className="help-search"><Icon name="search" size={22} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search questions, like “return”" aria-label="Search help" /></label>
        </div>
      </section>
      <section className="wrap topics">
        {topics.map(([i, t, s]) => (
          <button key={t} className={'topic' + (topic === t ? ' is-on' : '')} onClick={() => setTopic(topic === t ? '' : t)}><Icon name={i} size={26} /><b>{t}</b><span>{s}</span></button>
        ))}
      </section>
      <section className="wrap faq__in sec">
        <div className="faq__copy"><Label>FAQ</Label><h2 className="h2">Frequently asked questions</h2></div>
        <div>{items.length ? <Faq key={q + topic} items={items} /> : <p className="lead">No answers match “{q}”. Try another word or contact us.</p>}</div>
      </section>
      <section className="sec sec--grey"><div className="wrap row-between wrap-on-mobile"><div><h2 className="h2">Still need help?</h2><p className="lead">We aim to respond within 24–48 hours.</p></div><div className="btnrow"><Btn to="/contact-us">Contact us</Btn><Btn variant="ghost" href={`mailto:${CONTACT.email}`}>Email support</Btn></div></div></section>
    </div>
  )
}

export function Contact() {
  const [f, setF] = useState({ name: '', phone: '', email: '', message: '' })
  const [errs, setErrs] = useState({})
  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (f.name.trim().length < 2) er.name = 'Enter your name'
    if (!/^[6-9]\d{9}$/.test(f.phone)) er.phone = 'Enter a valid 10-digit mobile number'
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Enter a valid email'
    if (f.message.trim().length < 5) er.message = 'Tell us how we can help'
    setErrs(er); if (Object.keys(er).length) return
    const body = `Name: ${f.name}\nPhone: ${f.phone}\nEmail: ${f.email}\n\n${f.message}`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Message from khushpehno.com')}&body=${encodeURIComponent(body)}`
  }
  const set = (k) => (e) => setF({ ...f, [k]: k === 'phone' ? e.target.value.replace(/\D/g, '') : e.target.value })
  return (
    <div className="page">
      <section className="wrap contact">
        <div className="contact__copy">
          <Crumbs items={[['Home', '/'], ['Contact us']]} />
          <Label>Get in touch with KHUSH</Label>
          <h1 className="h2 h2--xl">We're here to help</h1>
          <p className="lead">We aim to respond within 24–48 hours. Whether it's a question about our collections or a request to delete your account, your message matters to us.</p>
          <div className="contact__list">
            <a href={`mailto:${CONTACT.email}`}><span className="sq sq--sm"><Icon name="mail" size={20} /></span><span><small>Email</small><b>{CONTACT.email}</b></span></a>
            <a href={CONTACT.whatsappLink} target="_blank" rel="noreferrer"><span className="sq sq--sm"><Icon name="chat" size={20} /></span><span><small>WhatsApp</small><b>{CONTACT.whatsapp}</b></span></a>
            <div><span className="sq sq--sm"><Icon name="pin" size={20} /></span><span><small>Address</small><b>{CONTACT.address}</b></span></div>
          </div>
        </div>
        <form className="contact__form" onSubmit={submit} noValidate>
          <h2 className="card__h">Send us a message</h2>
          <Field label="Name *" value={f.name} onChange={set('name')} error={errs.name} autoComplete="name" />
          <Field label="Phone number *" value={f.phone} onChange={set('phone')} error={errs.phone} inputMode="numeric" maxLength={10} prefix="+91" />
          <Field label="Email" type="email" value={f.email} onChange={set('email')} error={errs.email} autoComplete="email" />
          <Field label="Message *" textarea value={f.message} onChange={set('message')} error={errs.message} />
          <Btn type="submit" full>Send message</Btn>
          <p className="muted small">This opens your email app with the message ready to send to {CONTACT.email}.</p>
        </form>
      </section>
    </div>
  )
}

export function About() {
  return (
    <div className="page">
      <section className="about-hero">
        <img src={img(12)} alt="" /><img src={img(5)} alt="" />
        <div className="about-hero__shade" />
        <div className="wrap about-hero__copy"><Label light>About us</Label><h1 className="banner__big">Wear your joy</h1></div>
      </section>
      <section className="wrap about sec">
        <Reveal><Label>Who we are</Label><h2 className="h2">KHUSH is a fashion and lifestyle brand</h2></Reveal>
        <div>
          <Reveal><p className="lead lead--big">KHUSH offers curated apparel and accessories. We focus on quality, style, and a smooth shopping experience for our customers.</p></Reveal>
          {[['Our story', 'We started with a simple idea to make great design and comfort accessible. Today we serve customers across India with a wide range of products and reliable delivery.'], ['Our values', 'Quality, transparency, and customer satisfaction are at the heart of what we do. We work with trusted partners and processes to bring you products you can rely on.']].map(([h, t]) => (
            <Reveal key={h} className="about__block"><h3 className="h3">{h}</h3><p className="lead">{t}</p></Reveal>
          ))}
        </div>
      </section>
      <section className="sec sec--black"><div className="wrap stats3">{[['90 MIN', 'delivery in serviceable pincodes'], ['3 SHOPS', 'women, men and couple looks'], ['PAN-INDIA', 'delivery across India']].map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}</div></section>
      <section className="sec"><div className="wrap row-between wrap-on-mobile"><h2 className="h2">See what's new</h2><div className="btnrow"><Btn to="/winter-edit">Shop the Winter Edit</Btn><Btn variant="ghost" to="/contact-us">Contact us</Btn></div></div></section>
    </div>
  )
}

export function Policy() {
  const { pathname } = useLocation()
  const p = POLICIES.find((x) => x.path === pathname) || POLICIES[0]
  return (
    <div className="page">
      <section className="policy-head"><div className="wrap"><Crumbs items={[['Home', '/'], ['Policies'], [p.short]]} /><h1 className="h2 h2--xl">{p.title}</h1>{p.meta && <p className="label">{p.meta}</p>}</div></section>
      <div className="wrap policy-chips only-mobile">{POLICIES.map((x) => <Link key={x.path} to={x.path} className={'chip' + (x.path === p.path ? ' is-on' : '')}>{x.short}</Link>)}</div>
      <section className="wrap policy">
        <aside className="policy__menu only-desktop">
          <Label>Policies</Label>
          {POLICIES.map((x) => <Link key={x.path} to={x.path} className={x.path === p.path ? 'is-on' : ''}>{x.title}{x.path === p.path && <Icon name="arrow" size={16} />}</Link>)}
          <div className="policy__help"><b>Questions?</b><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><span>We reply within 24–48 hours.</span></div>
        </aside>
        <article className="policy__text">
          <p className="lead lead--big">{p.intro}</p>
          {p.sections.map(([h, body]) => (
            <section key={h}>
              <h2>{h}</h2>
              {body.map((b, i) => (Array.isArray(b) ? <ul key={i}>{b.map((li) => <li key={li}>{li}</li>)}</ul> : <p key={i}>{b}</p>))}
            </section>
          ))}
          {p.note && <p className="note">{p.note.text} <a className="inline" href={p.note.href} target="_blank" rel="noreferrer">Read the full terms</a></p>}
        </article>
      </section>
    </div>
  )
}

export function Blog() {
  const [cat, setCat] = useState('All')
  const posts = BLOG.filter((b) => cat === 'All' || b.cat === cat)
  const [first, ...rest] = posts
  return (
    <div className="page">
      <section className="wrap list-head">
        <Label>Fashion stories</Label>
        <h1 className="list-head__h">Insights, trends, style</h1>
        <div className="chips">{['All', 'Editorial', 'High fashion'].map((c) => <button key={c} className={'chip' + (cat === c ? ' is-on' : '')} onClick={() => setCat(c)}>{c}</button>)}</div>
      </section>
      {first && (
        <section className="wrap blog-feature">
          <a href="https://khushpehno.com/blog" target="_blank" rel="noreferrer" className="zoom"><img src={img(first.img)} alt="" /></a>
          <div><Label>{first.cat}</Label><h2 className="h2">{first.title}</h2><p className="lead">{first.excerpt}</p><p className="small">Nandani — {first.date}</p><a className="textlink" href="https://khushpehno.com/blog" target="_blank" rel="noreferrer">Read story <Icon name="arrow" size={18} /></a></div>
        </section>
      )}
      <section className="wrap blog-grid sec">
        {rest.map((b) => (
          <a key={b.title} href="https://khushpehno.com/blog" target="_blank" rel="noreferrer" className="post">
            <span className="zoom"><img src={img(b.img)} alt="" loading="lazy" /></span>
            <Label>{b.cat}</Label><h3 className="h3">{b.title}</h3><p className="muted">{b.excerpt}</p><span className="small">Nandani — {b.date}</span>
          </a>
        ))}
      </section>
    </div>
  )
}
