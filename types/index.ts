export interface Burger {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  badge?: string;
  spiceLevel?: number;
}

export interface Combo {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  items: string[];
  popular?: boolean;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export interface OrderForm {
  name: string;
  phone: string;
  address: string;
  orderType: "delivery" | "pickup";
  notes: string;
}
