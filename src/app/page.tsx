import Link from 'next/link';
import { books, categories, features, authors } from '@/data/books';
import BookCard from '@/components/BookCard';
import HeroBanner from '@/components/HeroBanner';

export default function HomePage() {
  const featuredBooks = books.filter(b => b.isFeatured);
  const bestsellerBooks = books.filter(b => b.isBestseller);
  const discountBooks = books.filter(b => b.isDiscount);

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-layout">
            <aside className="categories-sidebar">
              <h3>📂 Kategoriyalar</h3>
              {categories.map(cat => (
                <Link href={`/books?category=${cat.slug}`} key={cat.id} className="category-item">
                  <span className="cat-icon">{cat.icon}</span>
                  <span>{cat.name}</span>
                  <span className="cat-count">{cat.count}</span>
                </Link>
              ))}
            </aside>
            <HeroBanner />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {features.map((f, i) => (
              <div className="feature-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                <span className="feature-icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Tanlangan kitoblar</h2>
            <Link href="/books">Barchasini ko&apos;rish →</Link>
          </div>
          <div className="books-grid">
            {featuredBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>🔥 Eng ko&apos;p sotilgan</h2>
            <Link href="/books?sort=bestseller">Barchasini ko&apos;rish →</Link>
          </div>
          <div className="books-grid">
            {bestsellerBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Discounts */}
      {discountBooks.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <h2>🏷️ Chegirmadagi kitoblar</h2>
              <Link href="/discounts">Barchasini ko&apos;rish →</Link>
            </div>
            <div className="books-grid">
              {discountBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* App Promo */}
      <section>
        <div className="container">
          <div className="app-promo">
            <div className="app-promo-content">
              <h2>Tarbiyachi Nashr mobil ilovasini yuklab oling</h2>
              <p>Kitoblarni telefoningizdan qulay xarid qiling</p>
              <div className="app-buttons">
                <a href="#" className="app-btn">
                  🍎 <div><small>Yuklab oling</small><div className="store-name">App Store</div></div>
                </a>
                <a href="#" className="app-btn">
                  🤖 <div><small>Yuklab oling</small><div className="store-name">Google Play</div></div>
                </a>
              </div>
            </div>
            <div className="app-phone">📱</div>
          </div>
        </div>
      </section>

      {/* Authors */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>✍️ Mashhur mualliflar</h2>
            <Link href="/authors">Barchasini ko&apos;rish →</Link>
          </div>
          <div className="authors-grid">
            {authors.slice(0, 4).map(author => (
              <Link href={`/authors/${author.slug}`} key={author.id} className="author-card">
                <div className="author-avatar">
                  <img src={author.avatar} alt={author.name} loading="lazy" />
                </div>
                <h3>{author.name}</h3>
                <p>{author.booksCount} kitob</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
