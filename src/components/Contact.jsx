import instagramLogo from "../assets/instagram.png";
import tiktokLogo from "../assets/tiktok.png";
import whatsappLogo from "../assets/whatsapp.png";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="section-header">
          <div className="section-tag">📲 Temukan Kami</div>
          <h2 className="section-title">Tetap Terhubung</h2>
          <p className="section-sub">Ikuti update kami, kirim DM untuk pemesanan, atau sekadar sapa kami! 💌</p>
        </div>

        <div className="contact-cards">
          <a href="https://www.instagram.com/michael___208?igsh=MWU0OXF0ajhqZ3FobQ==" target="_blank" rel="noopener noreferrer" className="contact-card insta" id="link-instagram">
            <div className="contact-icon">
               <img src={instagramLogo} alt="Instagram" />
            </div>
            <h4>Instagram</h4>
            <p>@michael___208</p>
            <span className="contact-cta">Follow kami →</span>
          </a>

          <a href="https://www.tiktok.com/@akash_ngantuk?is_from_webapp=1&sender_device=pc" target="_blank" rel="noopener noreferrer" className="contact-card tiktok" id="link-tiktok">
            <div className="contact-icon">
              <img src={tiktokLogo} alt="TikTok" />
            </div>
            <h4>TikTok</h4>
            <p>@akash_ngantuk</p>
            <span className="contact-cta">Tonton kami →</span>
          </a>

          <a href="https://wa.me/6289601056499" target="_blank" rel="noopener noreferrer" className="contact-card whatsapp" id="link-whatsapp">
            <div className="contact-icon">
              <img src={whatsappLogo} alt="WhatsApp" />
            </div>
            <h4>WhatsApp</h4>
            <p>+62 896-0105-6499</p>
            <span className="contact-cta">Order sekarang →</span>
          </a>
        </div>

        <div className="contact-note">
          <p>📦 Order diproses dalam 1-3 hari kerja &nbsp;|&nbsp; 🚚 Pengiriman ke seluruh Indonesia &nbsp;|&nbsp; 💳 Transfer &amp; COD tersedia</p>
        </div>
      </div>
    </section>
  )
}
