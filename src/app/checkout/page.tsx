'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function CheckoutPage() {
  const [deliveryMethod, setDeliveryMethod] = useState('courier');

  return (
    <div className="container" style={{ padding: '32px 24px' }}>
      <h1 style={{ fontSize: '1.8rem', marginBottom: 32, fontFamily: 'Outfit' }}>💳 Xarid qilish</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32 }}>
        <div>
          {/* Personal Info */}
          <div style={{
            background: 'var(--bg-card)', borderRadius: 'var(--border-radius-lg)',
            padding: 28, boxShadow: 'var(--shadow-sm)', marginBottom: 24
          }}>
            <h3 style={{ marginBottom: 20 }}>Ma&apos;lumotlar *</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>Ismingiz</label>
                <input type="text" placeholder="Ismingizni kiriting" style={{
                  width: '100%', padding: '12px 16px', border: '2px solid var(--border-color)',
                  borderRadius: 10, background: 'var(--bg-main)', color: 'var(--text-primary)', fontSize: '0.92rem'
                }} />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>Familiyangiz</label>
                <input type="text" placeholder="Familiyangizni kiriting" style={{
                  width: '100%', padding: '12px 16px', border: '2px solid var(--border-color)',
                  borderRadius: 10, background: 'var(--bg-main)', color: 'var(--text-primary)', fontSize: '0.92rem'
                }} />
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>Telefon raqam</label>
                <input type="tel" placeholder="+998 -- --- -- --" style={{
                  width: '100%', padding: '12px 16px', border: '2px solid var(--border-color)',
                  borderRadius: 10, background: 'var(--bg-main)', color: 'var(--text-primary)', fontSize: '0.92rem'
                }} />
              </div>
            </div>
          </div>

          {/* Address */}
          <div style={{
            background: 'var(--bg-card)', borderRadius: 'var(--border-radius-lg)',
            padding: 28, boxShadow: 'var(--shadow-sm)', marginBottom: 24
          }}>
            <h3 style={{ marginBottom: 20 }}>Manzilingiz *</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>Hududni tanlang</label>
                <select style={{
                  width: '100%', padding: '12px 16px', border: '2px solid var(--border-color)',
                  borderRadius: 10, background: 'var(--bg-main)', color: 'var(--text-primary)', fontSize: '0.92rem'
                }}>
                  <option>Toshkent shahri</option>
                  <option>Toshkent viloyati</option>
                  <option>Samarqand</option>
                  <option>Buxoro</option>
                  <option>Farg&apos;ona</option>
                  <option>Andijon</option>
                  <option>Namangan</option>
                  <option>Xorazm</option>
                  <option>Navoiy</option>
                  <option>Qashqadaryo</option>
                  <option>Surxondaryo</option>
                  <option>Jizzax</option>
                  <option>Sirdaryo</option>
                  <option>Qoraqalpog&apos;iston</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>Tumanni tanlang</label>
                <select style={{
                  width: '100%', padding: '12px 16px', border: '2px solid var(--border-color)',
                  borderRadius: 10, background: 'var(--bg-main)', color: 'var(--text-primary)', fontSize: '0.92rem'
                }}>
                  <option>Chilonzor</option>
                  <option>Yunusobod</option>
                  <option>Mirzo Ulug&apos;bek</option>
                  <option>Sergeli</option>
                  <option>Yakkasaroy</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>Manzilingiz</label>
                <input type="text" placeholder="Ko'cha, uy raqami..." style={{
                  width: '100%', padding: '12px 16px', border: '2px solid var(--border-color)',
                  borderRadius: 10, background: 'var(--bg-main)', color: 'var(--text-primary)', fontSize: '0.92rem'
                }} />
              </div>
            </div>
          </div>

          {/* Delivery Method */}
          <div style={{
            background: 'var(--bg-card)', borderRadius: 'var(--border-radius-lg)',
            padding: 28, boxShadow: 'var(--shadow-sm)'
          }}>
            <h3 style={{ marginBottom: 20 }}>Yetkazish usuli *</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              {[
                { key: 'post', icon: '✉️', label: 'Pochta orqali', desc: '3-5 kun' },
                { key: 'pickup', icon: '🏢', label: 'Borib olish', desc: 'Bepul' },
                { key: 'courier', icon: '🚚', label: 'Kuryer orqali', desc: '1-2 kun' },
              ].map(m => (
                <button key={m.key} onClick={() => setDeliveryMethod(m.key)} style={{
                  padding: 20, borderRadius: 'var(--border-radius)', textAlign: 'center',
                  border: deliveryMethod === m.key ? '2px solid var(--primary)' : '2px solid var(--border-color)',
                  background: deliveryMethod === m.key ? 'var(--primary-light)' : 'var(--bg-main)',
                  cursor: 'pointer'
                }}>
                  <div style={{ fontSize: '2rem', marginBottom: 8 }}>{m.icon}</div>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem', color: deliveryMethod === m.key ? 'var(--primary)' : 'var(--text-primary)' }}>{m.label}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>{m.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Summary */}
        <div style={{
          background: 'var(--bg-card)', borderRadius: 'var(--border-radius-lg)',
          padding: 28, boxShadow: 'var(--shadow-md)', height: 'fit-content', position: 'sticky', top: 160
        }}>
          <h3 style={{ marginBottom: 20 }}>Sizning buyurtmangiz</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: '0.92rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Kitoblar (3)</span>
            <span style={{ fontWeight: 600 }}>101,000 so&apos;m</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: '0.92rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Yetkazib berish</span>
            <span style={{ fontWeight: 600 }}>20,000 so&apos;m</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: '0.92rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Chegirma</span>
            <span style={{ fontWeight: 600, color: 'var(--success)' }}>0 so&apos;m</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: '0.92rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Promokod uchun chegirma</span>
            <span style={{ fontWeight: 600 }}>0 so&apos;m</span>
          </div>
          <div style={{
            borderTop: '2px solid var(--border-color)', paddingTop: 16, marginTop: 16,
            display: 'flex', justifyContent: 'space-between', marginBottom: 20
          }}>
            <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Jami</span>
            <span style={{ fontWeight: 800, fontSize: '1.3rem', color: 'var(--primary)' }}>121,000 so&apos;m</span>
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: 16, cursor: 'pointer' }}>
            <input type="checkbox" style={{ accentColor: 'var(--primary)' }} />
            <Link href="/oferta" style={{ color: 'var(--primary)' }}>Qoidalarga</Link> roziman
          </label>

          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: 16, fontSize: '1.05rem' }}>
            Xarid qilish
          </button>
        </div>
      </div>
    </div>
  );
}
