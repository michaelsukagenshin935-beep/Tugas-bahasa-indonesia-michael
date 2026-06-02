import { useState, useEffect, useRef } from 'react'

const REVIEWS = [
  { id:1, text:'"Sooo cute omg!! Pesanan custom namaku Max udah jadi dan persis banget sama yang aku mau 🥺💗 Bakal order lagi!"', name:'Max ✨', city:'Jakarta',   initial:'M', avatarBg:'rgb(105, 199, 176)',   avatarColor:'#042c33' },
  { id:2, text:'"Kualitasnya bagus banget, talinya kuat ga kayak yang dari toko biasa. Desainnya juga lucu-lucu 🌸"',              name:'Steven 💙', city:'Bandung',   initial:'S', avatarBg:'rgb(174, 214, 241)',           avatarColor:'rgb(41, 98, 160)' },
  { id:3, text:'"Udah order 3x dan selalu puas!! Packagingnya juga super cute ada ribbon segala 🎀 Highly recommend!"',             name:'Lowen 🌟', city:'Surabaya',   initial:'L', avatarBg:'rgb(255, 240, 160)',           avatarColor:'rgb(122, 106, 0)' },
  { id:4, text:'"Harganya murah tapi kualitasnya premium banget!! Manik-maniknya ga gampang copot. Love love love 💜"',             name:'Wilson Bryan 🦋', city:'Yogyakarta', initial:'W', avatarBg:'rgb(215, 180, 243)',           avatarColor:'rgb(90, 45, 130)' },
  { id:5, text:'"Teman-teman se-geng juga pada order semua! Matching strap is the best idea ever 😭✨ Thank you CHARMX!!"',          name:'Leonardo 💗', city:'Medan', initial:'L', avatarBg:'rgb(255, 179, 198)', avatarColor:'rgb(160, 0, 58)' },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const trackRef = useRef(null)
  const timerRef = useRef(null)

  const goTo = (idx) => setCurrent(idx)

  useEffect(() => {
    if (!trackRef.current) return
    const w = trackRef.current.querySelector('.testi-card')?.offsetWidth || 320
    trackRef.current.style.transform = `translateX(-${current * (w + 24)}px)`
  }, [current])

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % REVIEWS.length)
    }, 3500)
    return () => clearInterval(timerRef.current)
  }, [])

  const pause = () => clearInterval(timerRef.current)
  const resume = () => {
    timerRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % REVIEWS.length)
    }, 3500)
  }

  return (
    <section className="testimonials" id="testimonials">
      <div className="section-header">
        <div className="section-tag">💬 Review</div>
        <h2 className="section-title">Apa Yang Customer Kami Katakan?</h2>
        <p className="section-sub">review asli dari CHARMX fans 💗</p>
      </div>

      <div className="testi-track-wrap" onMouseEnter={pause} onMouseLeave={resume}>
        <div className="testi-track" ref={trackRef}>
          {REVIEWS.map(r => (
            <div className="testi-card" key={r.id}>
              <div className="testi-stars">★★★★★</div>
              <p className="testi-text">{r.text}</p>
              <div className="testi-user">
                <div className="testi-avatar" style={{ background: r.avatarBg, color: r.avatarColor }}>
                  {r.initial}
                </div>
                <div>
                  <strong>{r.name}</strong>
                  <span>{r.city}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="testi-dots">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              className={`testi-dot${current === i ? ' active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
