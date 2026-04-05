'use client';
import { books } from '@/data/books';
import BookCard from '@/components/BookCard';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';

export default function BookDetailPage() {
  const params = useParams();
  const book = books.find(b => b.slug === params.slug) || books[0];
  const relatedBooks = books.filter(b => b.id !== book.id).slice(0, 5);
  const [activeTab, setActiveTab] = useState('info');
  const [qty, setQty] = useState(1);

  const formatPrice = (p: number) => p.toLocaleString('uz-UZ') + ' UZS';

  return (
    <div className="container" style={{ padding: '32px 24px' }}>
      {/* Breadcrumb */}
      <div style={{ display: 'flex', gap: 8, fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 24 }}>
        <Link href="/" style={{ color: 'var(--primary)' }}>Bosh sahifa</Link> /
        <Link href="/books" style={{ color: 'var(--primary)' }}>Kitoblar</Link> /
        <span>{book.title}</span>
      </div>

      {/* Book Detail */}
      <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: 40, marginBottom: 48 }}>
        {/* Left: Image */}
        <div style={{
          background: 'var(--bg-card)', borderRadius: 'var(--border-radius-lg)',
          padding: 24, boxShadow: 'var(--shadow-md)', position: 'relative'
        }}>
          <img src={book.coverImage} alt={book.title} style={{
            width: '100%', borderRadius: 12, aspectRatio: '3/4', objectFit: 'cover'
          }} />
          <button style={{
            position: 'absolute', bottom: 36, right: 36, width: 48, height: 48,
            borderRadius: '50%', background: 'rgba(255,255,255,0.9)', border: 'none',
            fontSize: '1.3rem', boxShadow: 'var(--shadow-md)', cursor: 'pointer'
          }}>❤️</button>
        </div>

        {/* Right: Info */}
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: 8, fontFamily: 'Outfit, sans-serif' }}>{book.title}</h1>
          <Link href={`/authors/${book.authorSlug}`} style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '1.05rem' }}>
            {book.author}
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '16px 0' }}>
            <span style={{ color: '#f59e0b', fontSize: '1.1rem' }}>
              {'★'.repeat(Math.floor(book.rating))}{'☆'.repeat(5 - Math.floor(book.rating))}
            </span>
            <span style={{ fontWeight: 600 }}>{book.rating}</span>
            <span style={{ color: 'var(--text-muted)' }}>({book.reviewsCount} ta izoh)</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, margin: '20px 0' }}>
            <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)' }}>{formatPrice(book.price)}</span>
            {book.oldPrice && (
              <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                {formatPrice(book.oldPrice)}
              </span>
            )}
          </div>

          {/* Metadata */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px 24px',
            background: 'var(--bg-main)', borderRadius: 'var(--border-radius)', padding: 20, margin: '20px 0'
          }}>
            {[
              ['📋 ISBN', book.isbn],
              ['🌐 Til', book.language],
              ['📅 Nashr yili', book.year],
              ['📄 Sahifalar', book.pages],
              ['🏢 Nashriyot', book.publisher],
              ['📕 Muqova', book.coverType],
            ].map(([label, value]) => (
              <div key={String(label)} style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{label}</span>
                <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{String(value)}</span>
              </div>
            ))}
          </div>

          {/* Quantity + Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 24 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 0, border: '2px solid var(--border-color)',
              borderRadius: 10, overflow: 'hidden'
            }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={{
                width: 44, height: 44, background: 'var(--bg-main)', fontSize: '1.2rem', border: 'none'
              }}>−</button>
              <span style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{qty}</span>
              <button onClick={() => setQty(qty + 1)} style={{
                width: 44, height: 44, background: 'var(--bg-main)', fontSize: '1.2rem', border: 'none'
              }}>+</button>
            </div>

            <button className="btn-primary" style={{ flex: 1, justifyContent: 'center', padding: '16px 32px', fontSize: '1.05rem' }}>
              🛒 Savatchaga qo&apos;shish
            </button>
            <button className="btn-outline" style={{ padding: '16px 32px', fontSize: '1.05rem' }}>
              Tezkor xarid
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ marginBottom: 48 }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {[
            { key: 'info', label: "Ma'lumot" },
            { key: 'reviews', label: 'Izohlar' },
            { key: 'quotes', label: 'Iqtiboslar' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: '12px 28px', borderRadius: 50, fontWeight: 600, fontSize: '0.95rem',
                background: activeTab === tab.key ? 'var(--primary)' : 'var(--bg-card)',
                color: activeTab === tab.key ? 'white' : 'var(--text-secondary)',
                border: activeTab === tab.key ? 'none' : '1px solid var(--border-color)',
                boxShadow: activeTab === tab.key ? 'var(--shadow-primary)' : 'var(--shadow-sm)'
              }}
            >{tab.label}</button>
          ))}
        </div>

        <div style={{
          background: 'var(--bg-card)', borderRadius: 'var(--border-radius-lg)',
          padding: 32, boxShadow: 'var(--shadow-sm)'
        }}>
          {activeTab === 'info' && (
            <div>
              <h3 style={{ marginBottom: 16 }}>Kitob haqida</h3>
              <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)' }}>{book.description}</p>
              <p style={{ lineHeight: 1.8, color: 'var(--text-secondary)', marginTop: 12 }}>
                Bu kitob sizga hayot haqida yangi tushunchalar beradi. Muallif o&apos;z tajribasini va
                bilimlarini kitobxonlar bilan baham ko&apos;radi. Kitob nafaqat qiziqarli, balki foydali ham.
              </p>
            </div>
          )}
          {activeTab === 'reviews' && (
            <div>
              <h3 style={{ marginBottom: 16 }}>Izohlar ({book.reviewsCount})</h3>
              {[
                { name: 'Aziz', rating: 5, text: "Ajoyib kitob! Har bir sahifasi qiziqarli.", date: '2024-12-15' },
                { name: 'Malika', rating: 4, text: "Juda yaxshi tarjima qilingan. Tavsiya qilaman.", date: '2024-11-20' },
                { name: 'Sardor', rating: 5, text: "Bu kitob hayotimga katta ta'sir qildi.", date: '2024-10-08' },
              ].map((r, i) => (
                <div key={i} style={{
                  padding: 20, borderBottom: '1px solid var(--border-color)', display: 'flex', gap: 16
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%', background: 'var(--primary-light)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700,
                    color: 'var(--primary)', flexShrink: 0
                  }}>{r.name[0]}</div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <strong>{r.name}</strong>
                      <span style={{ color: '#f59e0b' }}>{'★'.repeat(r.rating)}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{r.date}</span>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>{r.text}</p>
                  </div>
                </div>
              ))}
              <button className="btn-outline" style={{ marginTop: 20 }}>✍️ Izoh qoldirish</button>
            </div>
          )}
          {activeTab === 'quotes' && (
            <div>
              <h3 style={{ marginBottom: 16 }}>Iqtiboslar</h3>
              {[
                "Agar inson haqiqatan ham nimanidir xohlasa, butun olam uning istagini amalga oshirishga yordam beradi.",
                "Har bir yangi kun — bu yangi imkoniyatdir.",
              ].map((q, i) => (
                <blockquote key={i} style={{
                  borderLeft: '4px solid var(--primary)', padding: '16px 24px', margin: '16px 0',
                  background: 'var(--primary-light)', borderRadius: '0 12px 12px 0', fontStyle: 'italic',
                  color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7
                }}>
                  &ldquo;{q}&rdquo;
                </blockquote>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related Books */}
      <section className="section" style={{ padding: '0 0 40px' }}>
        <div className="section-header">
          <h2>O&apos;xshash kitoblar</h2>
          <Link href="/books">Barchasini ko&apos;rish →</Link>
        </div>
        <div className="books-grid">
          {relatedBooks.map(b => <BookCard key={b.id} book={b} />)}
        </div>
      </section>
    </div>
  );
}
