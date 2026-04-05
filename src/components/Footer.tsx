import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">
              <div className="logo-icon">📚</div>
              <span>Tarbiyachi Nashr</span>
            </div>
            <p style={{ marginTop: 12 }}>
              Tarbiyachi Nashr — O&apos;zbekistondagi eng yirik onlayn kitob do&apos;konlaridan biri. 
              Bizda 1000+ kitob mavjud. Sifatli kitoblar, tez yetkazib berish.
            </p>
          </div>

          <div>
            <h4>MENU</h4>
            <ul className="footer-links">
              <li><Link href="/about">Biz haqimizda</Link></li>
              <li><Link href="/how-to-buy">Qanday xarid qilinadi?</Link></li>
              <li><Link href="/delivery">Yetkazib berish</Link></li>
              <li><Link href="/branches">Filial va dilerlar</Link></li>
            </ul>
          </div>

          <div>
            <h4>KONTAKTLAR</h4>
            <div className="footer-contact">
              <div><span className="icon">📞</span> +998 71 230 00 50</div>
              <div><span className="icon">✉️</span> info@tarbiyachi.uz</div>
              <div><span className="icon">📍</span> Toshkent sh., Chilonzor tumani</div>
            </div>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Telegram">✈️</a>
              <a href="#" aria-label="YouTube">▶️</a>
            </div>
          </div>

          <div>
            <h4>ILOVANI YUKLAB OLING</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <a href="#" className="app-btn" style={{ justifyContent: 'center' }}>
                🍎 <div><small>Yuklab oling</small><div className="store-name">App Store</div></div>
              </a>
              <a href="#" className="app-btn" style={{ justifyContent: 'center' }}>
                🤖 <div><small>Yuklab oling</small><div className="store-name">Google Play</div></div>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Tarbiyachi Nashr. Barcha huquqlar himoyalangan.</span>
          <div style={{ display: 'flex', gap: 24 }}>
            <Link href="/oferta">Ommaviy oferta</Link>
            <Link href="/privacy">Maxfiylik siyosati</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
