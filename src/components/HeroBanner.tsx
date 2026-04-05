'use client';
import { useState, useEffect, useCallback } from 'react';
import { banners } from '@/data/books';

export default function HeroBanner() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % banners.length);
  }, []);

  const prev = () => {
    setCurrent((p) => (p - 1 + banners.length) % banners.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="hero-banner">
      {banners.map((banner, i) => (
        <div
          key={banner.id}
          className="banner-slide"
          style={{
            backgroundImage: `url(${banner.image})`,
            background: banner.gradient,
            display: i === current ? 'flex' : 'none',
          }}
        >
          <div className="banner-content">
            <h1>{banner.title}</h1>
            <p>{banner.subtitle}</p>
            <a href={banner.link} className="btn-primary">
              {banner.buttonText} →
            </a>
          </div>
        </div>
      ))}
      <button className="banner-nav prev" onClick={prev}>◀</button>
      <button className="banner-nav next" onClick={next}>▶</button>
      <div className="banner-dots">
        {banners.map((_, i) => (
          <button
            key={i}
            className={`banner-dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  );
}
