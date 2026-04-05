import { books } from '@/data/books';
import BookCard from '@/components/BookCard';
import Link from 'next/link';

export const metadata = {
  title: "Chegirmalar — Tarbiyachi Nashr",
  description: "Chegirmadagi kitoblar. Eng yaxshi kitoblar hamyonbop narxlarda.",
};

export default function DiscountsPage() {
  const discountBooks = books.filter(b => b.isDiscount || b.oldPrice);

  return (
    <div className="container" style={{ padding: '32px 24px' }}>
      <div className="section-header">
        <h2>🏷️ Chegirmalar</h2>
      </div>

      {/* Promo Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #ef4444, #f59e0b)', borderRadius: 'var(--border-radius-lg)',
        padding: '40px 48px', marginBottom: 32, color: 'white', display: 'flex',
        alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: 8 }}>30% gacha chegirmalar!</h2>
          <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>Eng yaxshi kitoblar endi yanada hamyonbop</p>
        </div>
        <div style={{ fontSize: '5rem' }}>🔥</div>
      </div>

      <div className="books-grid">
        {discountBooks.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      {discountBooks.length === 0 && (
        <div style={{
          textAlign: 'center', padding: 60, background: 'var(--bg-card)',
          borderRadius: 'var(--border-radius-lg)'
        }}>
          <div style={{ fontSize: '3rem', marginBottom: 16 }}>🏷️</div>
          <h3>Hozircha chegirmalar mavjud emas</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>Tez orada yangi aksiyalar e&apos;lon qilinadi</p>
          <Link href="/books" className="btn-primary">Kitoblar katalogi</Link>
        </div>
      )}
    </div>
  );
}
