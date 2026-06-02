const FEATS = [
  { icon: '🧿', title: '100+ Custom Manik-manik',       desc: 'Pilih dari koleksi manik-manik premium kami yang sangat banyak — mutiara, kristal, matte & lainnya!' },
  { icon: '🪡', title: 'Full Handmade',            desc: 'Setiap tali dibuat dengan tangan — dibuat dengan kesabaran dan cinta. 💕' },
  { icon: '🔗', title: 'Tali yang Kuat dan Tahan Putus', desc: 'Kami menggunakan tali nilon premium yang elastis namun sangat tahan lama — tidak mudah putus lagi!' },
  { icon: '👧', title: 'Cocok untuk Remaja',        desc: 'Desain trendi yang cocok untuk setiap estetika — dark academia, coquette, Y2K & lainnya!' },
]

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="features-inner">
        <div className="section-header light">
          <div className="section-tag">💎 Kenapa Memilih Kami?</div>
          <h2 className="section-title">Dibuat Dengan Extra Cinta</h2>
        </div>
        <div className="features-grid">
          {FEATS.map(f => (
            <div className="feat-card" key={f.title}>
              <span className="feat-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
