'use client';
import Link from 'next/link';
import { Book } from '@/data/books';

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  const formatPrice = (price: number) => {
    return price.toLocaleString('uz-UZ') + ' UZS';
  };

  return (
    <div className="book-card">
      <Link href={`/books/${book.slug}`}>
        <div className="book-cover">
          <img src={book.coverImage} alt={book.title} loading="lazy" />
          {book.isBestseller && <span className="book-badge bestseller">Bestseller</span>}
          {book.isDiscount && <span className="book-badge discount">Chegirma</span>}
        </div>
      </Link>
      <button className="book-fav" aria-label="Sevimlilarga qo'shish">❤️</button>
      <div className="book-info">
        <Link href={`/books/${book.slug}`}>
          <h3 className="book-title">{book.title}</h3>
        </Link>
        <p className="book-author">{book.author}</p>
        <div className="book-price">
          <span className="current">{formatPrice(book.price)}</span>
          {book.oldPrice && <span className="old">{formatPrice(book.oldPrice)}</span>}
        </div>
        <div className="book-rating">
          <span className="stars">{'★'.repeat(Math.floor(book.rating))}{'☆'.repeat(5 - Math.floor(book.rating))}</span>
          <span>{book.rating}</span>
          <span>({book.reviewsCount})</span>
        </div>
        <div className="book-actions">
          <button className="btn-buy">Tezkor sotib olish</button>
          <button className="btn-cart" aria-label="Savatga qo'shish">🛒</button>
        </div>
      </div>
    </div>
  );
}
