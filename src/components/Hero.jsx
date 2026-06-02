import heroImg from '../assets/hero.png'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg-blobs">
        <div className="blob blob1" />
        <div className="blob blob2" />
        <div className="blob blob3" />
      </div>

      <div className="hero-content">
        <div className="hero-badge-top">✨ Buatan Tangan Dengan Penuh Cinta ✨</div>
        <h1 className="hero-title">CHARMX</h1>
        <p className="hero-slogan">Pretty Princess, Pretty Phone</p>
        <p className="hero-sub">
          Tali ponsel manik manik buatan tangan untuk setiap selera—<br />soft, cute &amp; lembut, imut & benar-benar sesuai dengan kepribadianmu~
        </p>
        <div className="hero-btns">
          <a href="#gallery" className="btn btn-primary">Beli sekarang 🛍️</a>
          <a href="#custom"  className="btn btn-secondary">Custom Order 💌</a>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">500+</span>
            <span className="stat-label">Customers senang</span>
          </div>
          <span className="stat-div">🌸</span>
          <div className="stat">
            <span className="stat-num">100+</span>
            <span className="stat-label">Design Manik-manik</span>
          </div>
          <span className="stat-div">🌸</span>
          <div className="stat">
            <span className="stat-num">★4.9</span>
            <span className="stat-label">Rating</span>
          </div>
        </div>
      </div>

      <div className="hero-image-wrap">
        <div className="hero-img-bg" />
        <img src={heroImg} alt="CHARMX Phone Strap" className="hero-img" />
        <div className="hero-badge-float badge-f1">🩷 Best Seller</div>
        <div className="hero-badge-float badge-f2">⭐ Handmade</div>
      </div>
    </section>
  )
}
