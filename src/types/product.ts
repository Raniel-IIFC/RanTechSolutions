export type ProductCategory =
  | "Keyboards"
  | "Mice"
  | "Audio"
  | "Chargers & Cables"
  | "Storage"
  | "Accessories";

export type ProductTag = "New" | "Sale" | "Best Seller";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  stock: number;
  tag?: ProductTag;
  description: string;
  specs: ProductSpec[];
}

export interface FetchOptions {
  shouldFail?: boolean;
  delayMs?: number;
}
