'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Header() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [cartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (saved) {
      setTheme(saved);
      document.documentElement.setAttribute('data-theme', saved);
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-top">
          <Link href="/" className="logo">
            <div className="logo-icon">📚</div>
            <span>Tarbiyachi Nashr</span>
          </Link>
          <span className="header-slogan">Mutolaa Tarbiyachi Nashrdan boshlanar</span>

          <div className="header-search">
            <input
              type="text"
              placeholder="Kitob qidiring..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button aria-label="Qidirish">🔍</button>
          </div>

          <div className="header-actions">
            <select className="lang-select" defaultValue="uz">
              <option value="uz">🇺🇿 UZ</option>
              <option value="ru">🇷🇺 RU</option>
              <option value="en">🇬🇧 EN</option>
            </select>

            <button className="theme-toggle" onClick={toggleTheme} aria-label="Tungi rejim">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            <span className="header-phone">📞 +998 71 230 00 50</span>

            <div className="social-links">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Telegram">✈️</a>
            </div>
          </div>
        </div>

        <nav className="header-nav">
          <div className="nav-links">
            <Link href="/books" className="active">Kitoblar</Link>
            <Link href="/collections">To&apos;plamlar</Link>
            <Link href="/authors">Mualliflar</Link>
            <Link href="/discounts">Chegirmalar</Link>
          </div>

          <div className="nav-actions">
            <Link href="/cart" className="nav-btn">
              🛒 Savatcha
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </Link>
            <Link href="/favorites" className="nav-btn">
              ❤️ Sevimlilar
            </Link>
            <button className="nav-btn" onClick={() => alert('Profil tez orada!')}>
              👤 Profil
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
