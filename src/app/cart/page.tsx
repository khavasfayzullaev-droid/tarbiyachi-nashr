'use client';
import { books } from '@/data/books';
import Link from 'next/link';
import { useState } from 'react';

interface CartItem {
  book: typeof books[0];
  qty: number;
}

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([
    { book: books[0], qty: 1 },
    { book: books[3], qty: 2 },
  ]);

  const formatPrice = (p: number) => p.toLocaleString('uz-UZ');
  const subtotal = items.reduce((s, i) => s + i.book.price * i.qty, 0);
  const delivery = 20000;
  const total = subtotal + delivery;

  const updateQty = (idx: number, delta: number) => {
    setItems(prev => prev.map((item, i) =>
      i === idx ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };

  const removeItem = (idx: number) => {
    setItems(prev => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="container" style={{ padding: '32px 24px' }}>
      <h1 style={{ fontSize: '1.8rem', marginBottom: 32, fontFamily: 'Outfit' }}>🛒 Savatcha</h1>

      {items.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: 80, background: 'var(--bg-card)',
          borderRadius: 'var(--border-radius-lg)', boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ fontSize: '4rem', marginBottom: 16 }}>🛒</div>
          <h2 style={{ marginBottom: 8 }}>Savatcha bo&apos;sh</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>Kitoblarni qo&apos;shish uchun katalogga o&apos;ting</p>
          <Link href="/books" className="btn-primary">Kitoblar katalogi</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32 }}>
          {/* Cart Items */}
          <div>
            {items.map((item, idx) => (
              <div key={idx} style={{
                display: 'flex', gap: 20, padding: 24, marginBottom: 16,
                background: 'var(--bg-card)', borderRadius: 'var(--border-radius)',
                boxShadow: 'var(--shadow-sm)', alignItems: 'center'
              }}>
                <Link href={`/books/${item.book.slug}`}>
                  <img src={item.book.coverImage} alt={item.book.title} style={{
                    width: 80, height: 110, objectFit: 'cover', borderRadius: 8
                  }} />
                </Link>
                <div style={{ flex: 1 }}>
                  <Link href={`/books/${item.book.slug}`}>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: 4 }}>{item.book.title}</h3>
                  </Link>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 8 }}>{item.book.author}</p>
                  <div style={{ display: 'flex', gap: 12 }}>
                    <button style={{ fontSize: '0.82rem', color: 'var(--primary)', background: 'none', border: 'none' }}>
                      ❤️ Sevimlilarga
                    </button>
                    <button onClick={() => removeItem(idx)} style={{ fontSize: '0.82rem', color: 'var(--error)', background: 'none', border: 'none' }}>
                      🗑️ O&apos;chirish
                    </button>
                  </div>
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.1rem', minWidth: 120, textAlign: 'right' }}>
                  {formatPrice(item.book.price * item.qty)} so&apos;m
                </div>
                <div style={{
                  display: 'flex', alignItems: 'center', border: '2px solid var(--border-color)',
                  borderRadius: 10, overflow: 'hidden'
                }}>
                  <button onClick={() => updateQty(idx, -1)} style={{
                    width: 36, height: 36, background: 'var(--bg-main)', border: 'none', fontSize: '1.1rem'
                  }}>−</button>
                  <span style={{ width: 36, textAlign: 'center', fontWeight: 700 }}>{item.qty}</span>
                  <button onClick={() => updateQty(idx, 1)} style={{
                    width: 36, height: 36, background: 'var(--bg-main)', border: 'none', fontSize: '1.1rem'
                  }}>+</button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div style={{
            background: 'var(--bg-card)', borderRadius: 'var(--border-radius-lg)',
            padding: 28, boxShadow: 'var(--shadow-md)', height: 'fit-content', position: 'sticky', top: 160
          }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: 20 }}>Sizning buyurtmangiz</h3>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: '0.92rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Kitoblar ({items.reduce((s, i) => s + i.qty, 0)})</span>
              <span style={{ fontWeight: 600 }}>{formatPrice(subtotal)} so&apos;m</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: '0.92rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Yetkazib berish</span>
              <span style={{ fontWeight: 600 }}>{formatPrice(delivery)} so&apos;m</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: '0.92rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Chegirma</span>
              <span style={{ fontWeight: 600, color: 'var(--success)' }}>0 so&apos;m</span>
            </div>

            <div style={{
              borderTop: '2px solid var(--border-color)', paddingTop: 16, marginTop: 16,
              display: 'flex', justifyContent: 'space-between', marginBottom: 24
            }}>
              <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Jami</span>
              <span style={{ fontWeight: 800, fontSize: '1.3rem', color: 'var(--primary)' }}>{formatPrice(total)} so&apos;m</span>
            </div>

            <Link href="/checkout" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '16px', fontSize: '1.05rem' }}>
              Xarid qilish
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
