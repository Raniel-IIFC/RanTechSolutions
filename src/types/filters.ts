import type { ProductCategory } from "./product";

export type CategoryFilter = ProductCategory | "All";

export type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

export interface SortOptionItem {
  value: SortOption;
  label: string;
}
