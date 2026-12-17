import type { Product } from '../types';

export const products: Product[] = [
  {
    id: 'velvet-serum',
    name: 'Velvet Radiance Serum',
    tagline: 'Сияние, которое видно',
    description:
      'Концентрированная сыворотка с витамином C и ниацинамидом выравнивает тон, возвращает коже естественное сияние и упругость. Лёгкая текстура впитывается мгновенно, оставляя бархатистое ощущение.',
    price: 6850,
    category: 'face',
    volume: '30 мл',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop',
    badge: 'Bestseller',
    featured: true,
    notes: ['Витамин C', 'Ниацинамид', 'Гиалуроновая кислота'],
    ingredients: ['Aqua', 'Ascorbic Acid', 'Niacinamide', 'Sodium Hyaluronate', 'Tocopherol', 'Panthenol'],
  },
  {
    id: 'midnight-cream',
    name: 'Midnight Recovery Cream',
    tagline: 'Ночь работает на вас',
    description:
      'Питательный ночной крем с ретинолом и пептидами восстанавливает кожу во время сна. К утру лицо выглядит отдохнувшим, гладким и подтянутым.',
    price: 7900,
    originalPrice: 9200,
    category: 'face',
    volume: '50 мл',
    image:
      'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?q=80&w=1200&auto=format&fit=crop',
    badge: 'Новинка',
    featured: true,
    notes: ['Ретинол', 'Пептиды', 'Масло ши'],
    ingredients: ['Aqua', 'Retinol', 'Peptide Complex', 'Butyrospermum Parkii Butter', 'Ceramides', 'Squalane'],
  },
  {
    id: 'rose-elixir',
    name: 'Rose Dew Elixir',
    tagline: 'Глоток росы для кожи',
    description:
      'Увлажняющее масло-эликсир на основе экстракта дамасской розы и сквалана. Питает, смягчает и придаёт коже здоровое сияние без жирного блеска.',
    price: 5400,
    category: 'face',
    volume: '30 мл',
    image:
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=1200&auto=format&fit=crop',
    featured: true,
    notes: ['Дамасская роза', 'Сквалан', 'Витамин E'],
    ingredients: ['Squalane', 'Rosa Damascena Flower Oil', 'Tocopherol', 'Jojoba Oil', 'Calendula Extract'],
  },
  {
    id: 'silk-cleanser',
    name: 'Silk Cloud Cleanser',
    tagline: 'Чистота как прикосновение',
    description:
      'Деликатное очищающее молочко с экстрактом белого чая и центеллы. Мягко удаляет макияж и загрязнения, сохраняя естественный баланс кожи.',
    price: 3900,
    category: 'face',
    volume: '150 мл',
    image:
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop',
    featured: false,
    notes: ['Белый чай', 'Центелла', 'Алоэ'],
    ingredients: ['Aqua', 'Camellia Sinensis Leaf Extract', 'Centella Asiatica', 'Aloe Barbadensis', 'Glycerin'],
  },
  {
    id: 'luxe-body-oil',
    name: 'Luxe Body Silk Oil',
    tagline: 'Ритуал для тела',
    description:
      'Сухое масло для тела с нотами сандала и жасмина. Моментально впитывается, делает кожу шелковистой и оставляет тонкий аромат.',
    price: 4600,
    category: 'body',
    volume: '100 мл',
    image:
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=1200&auto=format&fit=crop',
    badge: 'Хит',
    featured: true,
    notes: ['Сандал', 'Жасмин', 'Миндаль'],
    ingredients: ['Caprylic/Capric Triglyceride', 'Prunus Amygdalus Dulcis Oil', 'Santalum Album Oil', 'Jasminum Officinale'],
  },
  {
    id: 'velour-lip',
    name: 'Velour Lip Elixir',
    tagline: 'Идеальный контур',
    description:
      'Питательный эликсир для губ с маслами ши и жожоба. Восстанавливает, разглаживает и придаёт губам естественный объём и мягкость.',
    price: 2900,
    category: 'lips',
    volume: '12 мл',
    image:
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=1200&auto=format&fit=crop',
    featured: false,
    notes: ['Масло ши', 'Жожоба', 'Витамин E'],
    ingredients: ['Ricinus Communis Seed Oil', 'Butyrospermum Parkii Butter', 'Simmondsia Chinensis Seed Oil', 'Tocopherol'],
  },
  {
    id: 'obsidian-mask',
    name: 'Obsidian Detox Mask',
    tagline: 'Глубокое очищение',
    description:
      'Детокс-маска с активированным углём и глиной каолин. Очищает поры, матирует и освежает кожу, не пересушивая её.',
    price: 4200,
    category: 'face',
    volume: '75 мл',
    image:
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=1200&auto=format&fit=crop',
    featured: false,
    notes: ['Уголь', 'Каолин', 'Ниaцинамид'],
    ingredients: ['Kaolin', 'Charcoal Powder', 'Niacinamide', 'Glycerin', 'Allantoin'],
  },
  {
    id: 'ritual-set',
    name: 'The Ritual Set',
    tagline: 'Полный уход в одном наборе',
    description:
      'Подарочный набор: очищающее молочко, сыворотка и ночной крем. Идеальное знакомство с философией NOIRÉ или роскошный подарок.',
    price: 15900,
    originalPrice: 18650,
    category: 'sets',
    volume: '3 продукта',
    image:
      'https://images.unsplash.com/photo-1522338140262-f46f5913618a?q=80&w=1200&auto=format&fit=crop',
    badge: 'Набор',
    featured: false,
    notes: ['Очищение', 'Сияние', 'Восстановление'],
    ingredients: ['Silk Cloud Cleanser', 'Velvet Radiance Serum', 'Midnight Recovery Cream'],
  },
];

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id);

export const getFeaturedProducts = (): Product[] => products.filter((p) => p.featured);

export const getProductsByCategory = (category: string): Product[] =>
  category === 'all' ? products : products.filter((p) => p.category === category);
