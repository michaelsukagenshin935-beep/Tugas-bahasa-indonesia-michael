import { useState } from 'react'

const COLORS  = [
  { label: 'Pink 🩷',    value: 'Pink',    bg: '#FFB3C6' },
  { label: 'Blue 🩵',    value: 'Blue',    bg: '#AED6F1' },
  { label: 'Yellow 💛',  value: 'Yellow',  bg: '#FFF0A0' },
  { label: 'Lavender 💜',value: 'Lavender',bg: '#D7B4F3' },
  { label: 'Mix 🌈',     value: 'Mix',     bg: 'linear-gradient(135deg,#FFB3C6,#AED6F1,#FFF0A0)' },
]
const CHARMS  = [' Heart',' Star',' Moon',' Butterfly',' Flower']
const PERKS   = ['Nama Anda dalam manik-manik','Pilih warna manik-manik','Pilih pesona Anda (heart, star, bow, moon…)','Kustomisasi panjang','Bungkus hadiah tersedia 🎁']

export default function CustomOrder() {
  const [name,      setName]     = useState('')
  const [beadName,  setBeadName] = useState('')
  const [color,     setColor]    = useState('Pink')
  const [charms,    setCharms]   = useState([])
  const [notes,     setNotes]    = useState('')
  const [wa,        setWa]       = useState('')

  const toggleCharm = (c) =>
    setCharms(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = encodeURIComponent(
      `Halo CHARMX! Saya mau custom order \n\n` +
      `Nama: ${name}\n` +
      `Nama di manik: ${beadName || '-'}\n` +
      `Tema warna: ${color}\n` +
      `Charm: ${charms.join(', ') || 'None'}\n` +
      `Catatan: ${notes || '-'}\n\nDitunggu ya kak! `
    )
    window.open(`https://wa.me/6289601056499?text=${msg}`, '_blank')
  }

  return (
    <section className="custom-order" id="custom">
      <div className="custom-inner">
        <div className="custom-text">
          <div className="section-tag">💌 personalisasi</div>
          <h2 className="section-title">Custom Order</h2>
          <p>Ingin tali jam yang 100% sesuai dengan kepribadianmu? Beri tahu kami namamu dan warna favoritmu. &amp; pesona — kita akan mewujudkannya!🌈</p>
          <ul className="custom-perks">
            {PERKS.map(p => <li key={p}>✅ {p}</li>)}
          </ul>
        </div>

        <div className="custom-form-wrap">
          <form onSubmit={handleSubmit}>
            <h3>Pesan Strap Impian Anda Sekarang 🌟</h3>

            <div className="form-group">
              <label>Nama Anda 💕</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="contoh. Michael" required />
            </div>

            <div className="form-group">
              <label>Nama di Manik-manik (max 8 karakter) ✨</label>
              <input value={beadName} onChange={e => setBeadName(e.target.value)} maxLength={8} placeholder="contoh. MICHAEL" />
            </div>

            <div className="form-group">
              <label>Tema Warna Manik-manik 🎨</label>
              <div className="color-choices">
                {COLORS.map(c => (
                  <button
                    type="button" key={c.value}
                    className={`color-btn${color === c.value ? ' active' : ''}`}
                    style={{ background: c.bg }}
                    onClick={() => setColor(c.value)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>pesona 🪄</label>
              <div className="charm-choices">
                {CHARMS.map(c => (
                  <button
                    type="button" key={c}
                    className={`charm-btn${charms.includes(c) ? ' active' : ''}`}
                    onClick={() => toggleCharm(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Catatan Tambahan 📝</label>
              <textarea rows={3} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Ada permintaan khusus?" />
            </div>

            <div className="form-group">
              <label>Nomor WhatsApp 📱</label>
              <input type="tel" value={wa} onChange={e => setWa(e.target.value)} placeholder="contoh. 089601056499" required />
            </div>

            <button type="submit" className="btn btn-primary full-w">
              Kirim Order via WhatsApp 💌
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
