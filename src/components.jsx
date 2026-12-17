import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { inr, off } from './data'

const paths = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  ne: <path d="M7 17 17 7M8 7h9v9" />,
  bolt: <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor" />,
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  bag: <><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8a3 3 0 0 1 6 0" /></>,
}

export function Icon({ name, size = 20, filled, className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"
      fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="square">
      {paths[name]}
    </svg>
  )
}

const ease = [0.22, 1, 0.36, 1]

/** Fades a block up once when it first enters the viewport. */
export function Reveal({ children, delay = 0, y = 28, className, as = 'div' }) {
  const M = motion[as]
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ duration: 0.8, ease, delay }}>
      {children}
    </M>
  )
}

export function Label({ children, light }) {
  return <p className={'label' + (light ? ' label--light' : '')}>[ {children} ]</p>
}

export function Btn({ children, variant = 'solid', href = '#', onClick, full }) {
  return (
    <a className={`btn btn--${variant}${full ? ' btn--full' : ''}`} href={href} onClick={onClick}>
      <span>{children}</span>
      <Icon name="arrow" size={18} />
    </a>
  )
}

export function Tag90() {
  return <span className="tag90"><Icon name="bolt" size={12} /> 90 MIN</span>
}

export function ProductCard({ p, onAdd, badge = 'tag', dark, save }) {
  const [liked, setLiked] = useState(false)
  return (
    <motion.article className={'pcard' + (dark ? ' pcard--dark' : '')} whileHover={{ y: -2 }} transition={{ duration: 0.25 }}>
      <a href="#" className="pcard__media" aria-label={p.name}>
        <img src={p.img} srcSet={`${p.imgSm} 560w, ${p.img} 1100w`} sizes="(max-width: 700px) 60vw, 20vw" alt={p.name} loading="lazy" />
        {badge === 'tag' && <Tag90 />}
        {badge === 'pct' && <span className="pcard__pct">−{off(p)}%</span>}
      </a>
      {!dark && (
        <motion.button className="pcard__heart" aria-label={liked ? 'Remove from wishlist' : 'Save to wishlist'}
          aria-pressed={liked} onClick={() => setLiked(!liked)} whileTap={{ scale: 0.85 }}>
          <Icon name="heart" size={18} filled={liked} />
        </motion.button>
      )}
      <div className="pcard__meta">
        <h3>{p.name}</h3>
        <p className="price">
          <b>{inr(p.price)}</b> <s>{inr(p.mrp)}</s> {badge !== 'pct' && !dark && <em>−{off(p)}%</em>}
        </p>
        {save && <p className="pcard__save">You save {inr(p.mrp - p.price)}</p>}
      </div>
      {onAdd && (
        <button className="pcard__add" onClick={() => onAdd(p)}><Icon name="bag" size={16} /> Add to bag</button>
      )}
    </motion.article>
  )
}

export function Faq({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq__list">
      {items.map(([q, a], i) => {
        const isOpen = open === i
        return (
          <div className="faq__item" key={q}>
            <button className="faq__q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
              <span>{q}</span>
              <span className={'faq__icon' + (isOpen ? ' is-open' : '')}><Icon name={isOpen ? 'minus' : 'plus'} size={20} /></span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div className="faq__a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }}>
                  <p>{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
