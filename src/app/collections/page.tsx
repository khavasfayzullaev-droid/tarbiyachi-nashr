import { books } from '@/data/books';
import BookCard from '@/components/BookCard';
import Link from 'next/link';

export const metadata = {
  title: "To'plamlar — Tarbiyachi Nashr",
  description: "Kitob to'plamlari. Chegirmali narxlarda kitob paketlarini tanlang.",
};

export default function CollectionsPage() {
  const collections = [
    {
      id: '1', title: "Klassik adabiyot to'plami", description: "Jahon adabiyotining eng yaxshi asarlari",
      price: 180000, oldPrice: 240000, books: books.slice(0, 4),
      gradient: 'linear-gradient(135deg, #1e3a5f, #2d6a9f)'
    },
    {
      id: '2', title: "Biznes kutubxonasi", description: "Muvaffaqiyatga olib boruvchi kitoblar",
      price: 120000, oldPrice: 160000, books: books.slice(4, 7),
      gradient: 'linear-gradient(135deg, #e8853d, #f5a623)'
    },
    {
      id: '3', title: "Bolalar uchun eng yaxshilar", description: "Farzandingiz uchun tanlangan kitoblar",
      price: 95000, oldPrice: 130000, books: books.slice(3, 6),
      gradient: 'linear-gradient(135deg, #48bb78, #38a169)'
    },
  ];

  const formatPrice = (p: number) => p.toLocaleString('uz-UZ');

  return (
    <div className="container" style={{ padding: '32px 24px' }}>
      <div className="section-header">
        <h2>📦 To&apos;plamlar</h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {collections.map(col => (
          <div key={col.id} style={{
            background: 'var(--bg-card)', borderRadius: 'var(--border-radius-lg)',
            overflow: 'hidden', boxShadow: 'var(--shadow-md)'
          }}>
            {/* Collection Header */}
            <div style={{
              background: col.gradient, padding: '32px 40px', color: 'white',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: 8 }}>{col.title}</h3>
                <p style={{ opacity: 0.85 }}>{col.description}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.9rem', textDecoration: 'line-through', opacity: 0.7 }}>
                  {formatPrice(col.oldPrice)} UZS
                </div>
                <div style={{ fontSize: '2rem', fontWeight: 800 }}>
                  {formatPrice(col.price)} UZS
                </div>
                <button className="btn-primary" style={{ marginTop: 12, background: 'rgba(255,255,255,0.2)', border: '2px solid white' }}>
                  🛒 Sotib olish
                </button>
              </div>
            </div>

            {/* Collection Books */}
            <div style={{ padding: 24 }}>
              <div className="books-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                {col.books.map(book => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
