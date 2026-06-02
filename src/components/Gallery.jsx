import { useState } from 'react'
import product1 from '../assets/product1.png'
import product2 from '../assets/product2.png'
import product3 from '../assets/product3.png'
import product4 from '../assets/product4.png'
import collectionImg from '../assets/collection.png'
import heroImg from '../assets/hero.png'

const PRODUCTS = [
  { id: 1, name: 'Pink Princess Strap',   desc: 'Manik-manik berbentuk hati + aksen mutiara 💗',       price: 18000, badge: 'Best Seller 🔥', badgeType: '',    img: product1,      cat: 'pink'   },
  { id: 2, name: 'Blue Skies Strap',      desc: 'Kombinasi pesona awan + bintang 🌟',          price: 20000, badge: 'New ✨',         badgeType: 'new', img: product2,      cat: 'blue'   },
  { id: 3, name: 'Sunshine Strap',        desc: 'Pesona matahari + bunga 🌻',                price: 15000, badge: '',              badgeType: '',    img: product3,      cat: 'yellow' },
  { id: 4, name: 'Butterfly Dream Strap', desc: 'Kupu-kupu + manik-manik lavender 🦋',        price: 25000, badge: 'Limited 💜',    badgeType: '',    img: product4,      cat: 'mix'    },
  { id: 5, name: 'Coquette Ribbon Strap', desc: 'Pita merah muda + hiasan pita 🎀',           price: 22000, badge: '',              badgeType: '',    img: collectionImg, cat: 'pink'   },
  { id: 6, name: 'CHARMX Signature',      desc: 'Desain manik-manik campuran ikonik kami ✨',         price: 23000, badge: 'Signature 👑',  badgeType: '',    img: heroImg,       cat: 'mix'    },
]

const FILTERS = ['all','pink','blue','yellow','mix']
const FILTER_LABELS = { all:'All ✨', pink:'Pink 🩷', blue:'Blue 🩵', yellow:'Yellow 💛', mix:'Mix 🎨' }

export default function Gallery({ onAddToCart }) {
  const [active, setActive] = useState('all')
  const [wishlist, setWishlist] = useState({})

  const visible = PRODUCTS.filter(p => active === 'all' || p.cat === active)

  const toggleWish = (id) => setWishlist(w => ({ ...w, [id]: !w[id] }))

  return (
    <section className="gallery" id="gallery">
      <div className="section-header">
        <div className="section-tag">🛍️ Beli Sekarang</div>
        <h2 className="section-title">Bestsellers Kami</h2>
        <p className="section-sub">Semuanya mulai dari Rp15.000 — Kelucuan yang terjangkau! 🌟</p>
      </div>

      <div className="gallery-filters">
        {FILTERS.map(f => (
          <button
            key={f}
            className={`filter-btn${active === f ? ' active' : ''}`}
            onClick={() => setActive(f)}
          >
            {FILTER_LABELS[f]}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {visible.map(p => (
          <div className="product-card" key={p.id}>
            <div className="product-img-wrap">
              <img src={p.img} alt={p.name} />
              {p.badge && <div className={`product-badge${p.badgeType ? ' '+p.badgeType : ''}`}>{p.badge}</div>}
              <button className="wishlist-btn" onClick={() => toggleWish(p.id)} aria-label="Wishlist">
                {wishlist[p.id] ? '🩷' : '🤍'}
              </button>
            </div>
            <div className="product-info">
              <h4>{p.name}</h4>
              <p className="product-desc">{p.desc}</p>
              <div className="product-footer">
                <span className="price">Rp{p.price.toLocaleString('id-ID')}</span>
                <button className="btn-cart" onClick={() => onAddToCart(p.name, p.price)}>
                  + Cart 🛒
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
