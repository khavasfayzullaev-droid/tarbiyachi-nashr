export interface Book {
  id: string;
  title: string;
  slug: string;
  author: string;
  authorSlug: string;
  price: number;
  oldPrice?: number;
  coverImage: string;
  rating: number;
  reviewsCount: number;
  category: string;
  language: string;
  pages: number;
  publisher: string;
  year: number;
  isbn: string;
  coverType: string;
  description: string;
  isBestseller?: boolean;
  isFeatured?: boolean;
  isDiscount?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  count: number;
}

export interface Author {
  id: string;
  name: string;
  slug: string;
  avatar: string;
  booksCount: number;
  bio: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  buttonText: string;
  link: string;
  gradient: string;
}

export const categories: Category[] = [
  { id: "1", name: "Badiiy adabiyotlar", slug: "badiiy", icon: "📖", count: 245 },
  { id: "2", name: "Bolalar adabiyoti", slug: "bolalar", icon: "🧒", count: 132 },
  { id: "3", name: "O'quv adabiyotlar", slug: "oquv", icon: "📚", count: 198 },
  { id: "4", name: "Biografik va memuar", slug: "biografik", icon: "👤", count: 67 },
  { id: "5", name: "Biznes adabiyotlar", slug: "biznes", icon: "💼", count: 156 },
  { id: "6", name: "Diniy adabiyotlar", slug: "diniy", icon: "🕌", count: 89 },
  { id: "7", name: "Ilmiy-ommabop", slug: "ilmiy", icon: "🔬", count: 73 },
  { id: "8", name: "Psixologiya", slug: "psixologiya", icon: "🧠", count: 94 },
  { id: "9", name: "Falsafa", slug: "falsafa", icon: "💭", count: 45 },
  { id: "10", name: "Iqtisodiyot", slug: "iqtisodiyot", icon: "📊", count: 58 },
  { id: "11", name: "She'riyat", slug: "sheriyat", icon: "✍️", count: 36 },
  { id: "12", name: "Tarix", slug: "tarix", icon: "🏛️", count: 82 },
];

export const authors: Author[] = [
  { id: "1", name: "Alisher Navoiy", slug: "alisher-navoiy", avatar: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Navoi.jpg/220px-Navoi.jpg", booksCount: 12, bio: "Buyuk o'zbek shoiri va mutafakkiri" },
  { id: "2", name: "Abdulla Qodiriy", slug: "abdulla-qodiriy", avatar: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Abdulla_Qodiriy.jpg/220px-Abdulla_Qodiriy.jpg", booksCount: 8, bio: "O'zbek romanchiligining asoschisi" },
  { id: "3", name: "Cho'lpon", slug: "cholpon", avatar: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Cholpon.jpg/220px-Cholpon.jpg", booksCount: 6, bio: "O'zbek adabiyotining yirik vakili" },
  { id: "4", name: "Paulo Koelo", slug: "paulo-koelo", avatar: "https://i.pravatar.cc/150?img=11", booksCount: 15, bio: "Braziliyalik mashhur yozuvchi" },
  { id: "5", name: "Fyodor Dostoyevskiy", slug: "fyodor-dostoyevskiy", avatar: "https://i.pravatar.cc/150?img=12", booksCount: 18, bio: "Rus adabiyotining buyuk yozuvchisi" },
  { id: "6", name: "Viktor Gyugo", slug: "viktor-gyugo", avatar: "https://i.pravatar.cc/150?img=13", booksCount: 10, bio: "Fransuz romantizm adabiyotining asoschisi" },
  { id: "7", name: "Jeyn Ostin", slug: "jeyn-ostin", avatar: "https://i.pravatar.cc/150?img=44", booksCount: 7, bio: "Ingliz adabiyotining mashhur yozuvchisi" },
  { id: "8", name: "Og'a Kristi", slug: "agata-kristi", avatar: "https://i.pravatar.cc/150?img=45", booksCount: 22, bio: "Detektiv janrining malikasi" },
];

export const books: Book[] = [
  {
    id: "1", title: "Alkimyogar", slug: "alkimyogar", author: "Paulo Koelo", authorSlug: "paulo-koelo",
    price: 45000, coverImage: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=420&fit=crop",
    rating: 4.8, reviewsCount: 124, category: "Badiiy adabiyotlar", language: "O'zbek", pages: 198,
    publisher: "Tarbiyachi Nashr", year: 2024, isbn: "978-9943-01-001-1", coverType: "Qattiq muqova",
    description: "Alkimyogar — bu o'z taqdiringizni topish va orzularingizni amalga oshirish haqidagi kitob.",
    isBestseller: true, isFeatured: true
  },
  {
    id: "2", title: "O'tkan kunlar", slug: "otkan-kunlar", author: "Abdulla Qodiriy", authorSlug: "abdulla-qodiriy",
    price: 38000, coverImage: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=420&fit=crop",
    rating: 4.9, reviewsCount: 256, category: "Badiiy adabiyotlar", language: "O'zbek", pages: 320,
    publisher: "Tarbiyachi Nashr", year: 2023, isbn: "978-9943-01-002-8", coverType: "Qattiq muqova",
    description: "O'zbek adabiyotining durdonasi — sevgi va fidoyilik haqidagi buyuk roman.",
    isBestseller: true, isFeatured: true
  },
  {
    id: "3", title: "Jinoyat va jazo", slug: "jinoyat-va-jazo", author: "Fyodor Dostoyevskiy", authorSlug: "fyodor-dostoyevskiy",
    price: 52000, coverImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=420&fit=crop",
    rating: 4.7, reviewsCount: 89, category: "Badiiy adabiyotlar", language: "O'zbek", pages: 576,
    publisher: "Tarbiyachi Nashr", year: 2024, isbn: "978-9943-01-003-5", coverType: "Qattiq muqova",
    description: "Dostoyevskiyning eng mashhur romani — inson ruhiyati va vijdon haqida.",
    isBestseller: true
  },
  {
    id: "4", title: "Kichik shahzoda", slug: "kichik-shahzoda", author: "Antuan de Sent-Ekzyuperi", authorSlug: "antuan",
    price: 28000, coverImage: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=300&h=420&fit=crop",
    rating: 4.9, reviewsCount: 312, category: "Bolalar adabiyoti", language: "O'zbek", pages: 96,
    publisher: "Tarbiyachi Nashr", year: 2024, isbn: "978-9943-01-004-2", coverType: "Yumshoq muqova",
    description: "Dunyodagi eng mashhur ertak — do'stlik va muhabbat haqida.",
    isFeatured: true
  },
  {
    id: "5", title: "Atom odatlari", slug: "atom-odatlari", author: "Jeyms Klir", authorSlug: "jeyms-klir",
    price: 55000, coverImage: "https://images.unsplash.com/photo-1535398089889-dd807df1dfaa?w=300&h=420&fit=crop",
    rating: 4.6, reviewsCount: 78, category: "Biznes adabiyotlar", language: "O'zbek", pages: 288,
    publisher: "Tarbiyachi Nashr", year: 2024, isbn: "978-9943-01-005-9", coverType: "Qattiq muqova",
    description: "Hayotingizni o'zgartiruvchi kichik odatlar kuchi haqida.",
    isBestseller: true
  },
  {
    id: "6", title: "Mag'rur va g'urur", slug: "magrur-va-gurur", author: "Jeyn Ostin", authorSlug: "jeyn-ostin",
    price: 42000, oldPrice: 56000, coverImage: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=300&h=420&fit=crop",
    rating: 4.5, reviewsCount: 67, category: "Badiiy adabiyotlar", language: "O'zbek", pages: 384,
    publisher: "Tarbiyachi Nashr", year: 2023, isbn: "978-9943-01-006-6", coverType: "Yumshoq muqova",
    description: "Ingliz adabiyotining eng sevimli romanlaridan biri.",
    isDiscount: true, isFeatured: true
  },
  {
    id: "7", title: "Ikki eshik orasi", slug: "ikki-eshik-orasi", author: "Cho'lpon", authorSlug: "cholpon",
    price: 35000, coverImage: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300&h=420&fit=crop",
    rating: 4.8, reviewsCount: 145, category: "Badiiy adabiyotlar", language: "O'zbek", pages: 256,
    publisher: "Tarbiyachi Nashr", year: 2024, isbn: "978-9943-01-007-3", coverType: "Qattiq muqova",
    description: "Cho'lponning mashhur romani — istiqlol va ozodlik haqida.",
    isBestseller: true
  },
  {
    id: "8", title: "Bolalik", slug: "bolalik", author: "Abdulla Qodiriy", authorSlug: "abdulla-qodiriy",
    price: 32000, oldPrice: 40000, coverImage: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=300&h=420&fit=crop",
    rating: 4.4, reviewsCount: 55, category: "Bolalar adabiyoti", language: "O'zbek", pages: 176,
    publisher: "Tarbiyachi Nashr", year: 2023, isbn: "978-9943-01-008-0", coverType: "Yumshoq muqova",
    description: "Bolalar uchun ajoyib hikoyalar to'plami.",
    isDiscount: true
  },
  {
    id: "9", title: "Maktub", slug: "maktub", author: "Paulo Koelo", authorSlug: "paulo-koelo",
    price: 42000, coverImage: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=300&h=420&fit=crop",
    rating: 4.5, reviewsCount: 92, category: "Falsafa", language: "O'zbek", pages: 224,
    publisher: "Tarbiyachi Nashr", year: 2024, isbn: "978-9943-01-009-7", coverType: "Qattiq muqova",
    description: "Hayotning ma'nosi haqida chuqur mushohada.",
    isFeatured: true
  },
  {
    id: "10", title: "Pul psixologiyasi", slug: "pul-psixologiyasi", author: "Morgan Xausel", authorSlug: "morgan-xausel",
    price: 48000, coverImage: "https://images.unsplash.com/photo-1553729459-uj3kbbq2jzui?w=300&h=420&fit=crop",
    rating: 4.7, reviewsCount: 103, category: "Biznes adabiyotlar", language: "O'zbek", pages: 272,
    publisher: "Tarbiyachi Nashr", year: 2024, isbn: "978-9943-01-010-3", coverType: "Qattiq muqova",
    description: "Pulga bo'lgan munosabatingizni o'zgartiruvchi kitob.",
    isBestseller: true
  },
];

export const banners: Banner[] = [
  {
    id: "1", title: "Yangi kitoblar kolleksiyasi", subtitle: "1000+ kitoblar orasidan o'zingizga mosini toping",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&h=500&fit=crop",
    buttonText: "Batafsil", link: "/books", gradient: "linear-gradient(135deg, #1e3a5f 0%, #2d6a9f 100%)"
  },
  {
    id: "2", title: "30% gacha chegirmalar", subtitle: "Eng yaxshi kitoblar endi hamyonbop narxlarda",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&h=500&fit=crop",
    buttonText: "Chegirmalar", link: "/discounts", gradient: "linear-gradient(135deg, #e8853d 0%, #f5a623 100%)"
  },
  {
    id: "3", title: "Bolalar uchun kitoblar", subtitle: "Farzandingiz uchun eng yaxshi kitoblarni tanlang",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200&h=500&fit=crop",
    buttonText: "Ko'rish", link: "/books?category=bolalar", gradient: "linear-gradient(135deg, #48bb78 0%, #38a169 100%)"
  },
];

export const features = [
  { icon: "🚚", title: "Yetkazib berish", description: "Toshkent bo'ylab 1 kun ichida yetkazib beramiz" },
  { icon: "📚", title: "Keng tanlov", description: "1000+ kitoblarni topishingiz mumkin" },
  { icon: "💳", title: "Oson to'lov", description: "Naqd va karta orqali to'lov qilishingiz mumkin" },
  { icon: "🔒", title: "Himoyalangan tizim", description: "Ma'lumotlaringiz xavfsizligini ta'minlaymiz" },
];
