import { books, categories } from '@/data/books';
import BookCard from '@/components/BookCard';
import Link from 'next/link';

export const metadata = {
  title: "Kitoblar — Tarbiyachi Nashr",
  description: "Barcha kitoblar katalogi. Badiiy, biznes, bolalar, diniy va boshqa turdagi kitoblar.",
};

export default function BooksPage() {
  return (
    <div className="container" style={{ padding: '32px 24px' }}>
      <div className="section-header">
        <h2>📚 Kitoblar</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 24 }}>
        {/* Sidebar Filters */}
        <aside style={{
          background: 'var(--bg-card)',
          borderRadius: 'var(--border-radius-lg)',
          padding: 20,
          boxShadow: 'var(--shadow-sm)',
          height: 'fit-content',
          position: 'sticky',
          top: 160
        }}>
          <div style={{ marginBottom: 20 }}>
            <input
              type="text"
              placeholder="Qidirish..."
              style={{
                width: '100%', padding: '10px 14px', border: '2px solid var(--border-color)',
                borderRadius: 8, background: 'var(--bg-main)', color: 'var(--text-primary)', fontSize: '0.9rem'
              }}
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <h4 style={{ fontSize: '0.95rem', marginBottom: 12 }}>Kategoriya</h4>
            {categories.map(cat => (
              <label key={cat.id} style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0',
                fontSize: '0.88rem', color: 'var(--text-secondary)', cursor: 'pointer'
              }}>
                <input type="checkbox" style={{ accentColor: 'var(--primary)' }} />
                <span>{cat.icon} {cat.name}</span>
                <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>({cat.count})</span>
              </label>
            ))}
          </div>

          <div style={{ marginBottom: 24 }}>
            <h4 style={{ fontSize: '0.95rem', marginBottom: 12 }}>Narx</h4>
            <input type="range" min="0" max="100000" style={{ width: '100%', accentColor: 'var(--primary)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>
              <span>0 UZS</span>
              <span>100,000 UZS</span>
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <h4 style={{ fontSize: '0.95rem', marginBottom: 12 }}>Til</h4>
            {['O\'zbek', 'Русский', 'English', 'العربية'].map(lang => (
              <label key={lang} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <input type="checkbox" style={{ accentColor: 'var(--primary)' }} />
                {lang}
              </label>
            ))}
          </div>

          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
            Filtrlash
          </button>
        </aside>

        {/* Books Grid */}
        <div>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginBottom: 20, background: 'var(--bg-card)', padding: '12px 20px',
            borderRadius: 'var(--border-radius)', boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Ko&apos;rsatish:</span>
              {[9, 24, 36].map(n => (
                <button key={n} style={{
                  padding: '4px 12px', borderRadius: 6, fontSize: '0.85rem', fontWeight: 600,
                  background: n === 9 ? 'var(--primary)' : 'var(--bg-main)',
                  color: n === 9 ? 'white' : 'var(--text-secondary)',
                  border: '1px solid var(--border-color)'
                }}>{n}</button>
              ))}
            </div>
            <select style={{
              padding: '8px 16px', borderRadius: 8, border: '1px solid var(--border-color)',
              background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: '0.85rem'
            }}>
              <option>Saralash</option>
              <option>Narx: arzondan qimmatga</option>
              <option>Narx: qimmatdan arzonga</option>
              <option>Eng yangi</option>
              <option>Eng mashhur</option>
            </select>
          </div>

          <div className="books-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
            {books.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>

          {/* Pagination */}
          <div style={{
            display: 'flex', justifyContent: 'center', gap: 8, marginTop: 40
          }}>
            {[1, 2, 3, 4, 5].map(p => (
              <button key={p} style={{
                width: 40, height: 40, borderRadius: 10, fontSize: '0.9rem', fontWeight: 600,
                background: p === 1 ? 'var(--primary)' : 'var(--bg-card)',
                color: p === 1 ? 'white' : 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-sm)'
              }}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
