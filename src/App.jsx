import { useState, useEffect } from 'react'
import './index.css'
import Navbar        from './components/Navbar'
import Hero          from './components/Hero'
import Showcase      from './components/Showcase'
import Features      from './components/Features'
import Gallery       from './components/Gallery'
import CustomOrder   from './components/CustomOrder'
import Testimonials  from './components/Testimonials'
import Contact       from './components/Contact'

function CartToast({ message, show }) {
  return (
    <div className={`cart-toast${show ? ' show' : ''}`}>
      {message}
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">🎀 <strong>CHARMX</strong> 🎀</div>
      <p className="footer-tagline">Pretty Princess, Pretty Phone</p>
      <p className="footer-copy">© 2025 CHARMX. Dibuat dengan 💗 &amp; banyak sekali manik-manik.</p>
    </footer>
  )
}

export default function App() {
  const [toast, setToast]       = useState({ show: false, message: '' })

  const handleAddToCart = (name, price) => {
    setToast({ show: true, message: `${name} ditambahkan! 🛒 Rp${price.toLocaleString('id-ID')}` })
    setTimeout(() => setToast(t => ({ ...t, show: false })), 2500)
  }

  useEffect(() => {
    const els = document.querySelectorAll('.feat-card, .product-card, .testi-card, .contact-card, .showcase-card')
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1'
          entry.target.style.animation = 'slideUp .55s ease forwards'
          obs.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    els.forEach(el => { el.style.opacity = '0'; obs.observe(el) })
    return () => obs.disconnect()
  }, [])

  return (
    <>
      {/* Floating doodles */}
      <div className="doodle doodle-heart1">🩷</div>
      <div className="doodle doodle-star1">⭐</div>
      <div className="doodle doodle-star2">✨</div>
      <div className="doodle doodle-heart2">💜</div>
      <div className="doodle doodle-ribbon">🎀</div>

      <Navbar />
      <Hero />
      <Showcase />
      <Features />
      <Gallery onAddToCart={handleAddToCart} />
      <CustomOrder />
      <Testimonials />
      <Contact />
      <Footer />

      <CartToast show={toast.show} message={toast.message} />
    </>
  )
}
