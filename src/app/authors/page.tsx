import { authors } from '@/data/books';
import Link from 'next/link';

export const metadata = {
  title: "Mualliflar — Tarbiyachi Nashr",
  description: "Mashhur mualliflar ro'yxati. O'zbek va jahon adabiyotining eng yaxshi yozuvchilari.",
};

export default function AuthorsPage() {
  return (
    <div className="container" style={{ padding: '32px 24px' }}>
      <div className="section-header">
        <h2>✍️ Mualliflar</h2>
      </div>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20
      }}>
        {authors.map(author => (
          <Link href={`/authors/${author.slug}`} key={author.id} className="author-card">
            <div className="author-avatar">
              <img src={author.avatar} alt={author.name} loading="lazy" />
            </div>
            <h3>{author.name}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 8 }}>{author.bio}</p>
            <span style={{
              display: 'inline-block', padding: '4px 14px', borderRadius: 20,
              background: 'var(--primary-light)', color: 'var(--primary)',
              fontSize: '0.8rem', fontWeight: 600
            }}>{author.booksCount} kitob</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
