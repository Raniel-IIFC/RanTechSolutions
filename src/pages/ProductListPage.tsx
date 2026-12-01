import { useState } from "react";
import { Search } from "lucide-react";
import { useProductsQuery } from "@/api/productQueries";
import ProductCard from "@/components/ProductCard";
import QueryState from "@/components/QueryState";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CATEGORIES } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import type { CategoryFilter, SortOption, SortOptionItem } from "@/types/filters";
import type { Product } from "@/types/product";

const SORT_OPTIONS: SortOptionItem[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

const CATEGORY_FILTERS: CategoryFilter[] = ["All", ...CATEGORIES];

function isCategoryFilter(value: string): value is CategoryFilter {
  return CATEGORY_FILTERS.some((category) => category === value);
}

function isSortOption(value: string): value is SortOption {
  return SORT_OPTIONS.some((option) => option.value === value);
}

function sortProducts(products: Product[], sortBy: SortOption): Product[] {
  const sorted = [...products];
  switch (sortBy) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "featured":
      return sorted;
  }
}

export default function ProductListPage() {
  const addItem = useCartStore((s) => s.addItem);
  const { data: products, isLoading, isError, error } = useProductsQuery();
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filtered = sortProducts(
    (products ?? []).filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesSearch =
        normalizedSearch === "" ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.brand.toLowerCase().includes(normalizedSearch);
      return matchesCategory && matchesSearch;
    }),
    sortBy
  );

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-3xl sm:text-4xl">All Products</h1>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search products or brands..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-10 bg-card pl-9"
            aria-label="Search products"
          />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <Select
            value={category}
            onValueChange={(value) => {
              if (isCategoryFilter(value)) setCategory(value);
            }}
          >
            <SelectTrigger className="h-10! w-full bg-card sm:w-48" aria-label="Filter by category">
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper">
              {CATEGORY_FILTERS.map((item) => (
                <SelectItem key={item} value={item}>
                  {item === "All" ? "All Categories" : item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={sortBy}
            onValueChange={(value) => {
              if (isSortOption(value)) setSortBy(value);
            }}
          >
            <SelectTrigger className="h-10! w-full bg-card sm:w-48" aria-label="Sort products">
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper">
              {SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {!isLoading && !isError && (
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{filtered.length}</span> of {products?.length ?? 0}{" "}
          products
        </p>
      )}

      <QueryState
        isLoading={isLoading}
        isError={isError}
        error={error}
        isEmpty={filtered.length === 0}
        emptyMessage="No products match your search. Try another keyword or category."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={addItem} />
          ))}
        </div>
      </QueryState>
    </section>
  );
}
