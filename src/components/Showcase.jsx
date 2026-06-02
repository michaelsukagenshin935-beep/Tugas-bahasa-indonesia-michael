import collectionImg from '../assets/collection.png'
import product1 from '../assets/product1.png'
import product2 from '../assets/product2.png'

export default function Showcase() {
  return (
    <section className="showcase" id="products">
      <div className="section-header">
        <div className="section-tag">🌸 Koleksi Kami</div>
        <h2 className="section-title">Handcrafted Just For You</h2>
        <p className="section-sub">Setiap tali dibuat dengan tangan penuh cinta — tidak ada yang benar-benar sama! 💕</p>
      </div>

      <div className="showcase-grid">
        <div className="showcase-card featured">
          <img src={collectionImg} alt="CHARMX Collection" />
          <div className="showcase-card-body">
            <span className="tag-pill">🎀 Full Collection</span>
            <h3>Mix &amp; Match Collection</h3>
            <p>Padukan berbagai warna dan aksesoris untuk menyesuaikan OOTD Anda setiap hari!</p>
            <a href="#gallery" className="btn btn-sm">Explore →</a>
          </div>
        </div>

        <div className="showcase-card">
          <img src={product1} alt="Pink Princess Strap" />
          <div className="showcase-card-body">
            <span className="tag-pill">💗 Fan Fav</span>
            <h3>Pink Princess</h3>
            <p>Mutiara merah muda lembut &amp; Liontin berbentuk hati — favorit banyak orang!</p>
          </div>
        </div>

        <div className="showcase-card">
          <img src={product2} alt="Blue Skies Strap" />
          <div className="showcase-card-body">
            <span className="tag-pill">🩵 Dreamy</span>
            <h3>Blue Skies</h3>
            <p>Manik-manik biru pastel dengan awan &amp; Liontin bintang untuk nuansa yang dreamy.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
