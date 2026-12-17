export type Category = 'face' | 'body' | 'lips' | 'eyes' | 'sets';

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: Category;
  volume: string;
  image: string;
  badge?: string;
  featured?: boolean;
  notes: string[];
  ingredients: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
}
