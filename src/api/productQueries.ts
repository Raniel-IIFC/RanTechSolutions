import { useQuery } from "@tanstack/react-query";
import { fetchProductsFromApi, fetchProductByIdFromApi } from "@/data/products";
import type { Product } from "@/types/product";

export function useProductsQuery() {
  return useQuery<Product[], Error>({
    queryKey: ["products"],
    queryFn: () => fetchProductsFromApi(),
  });
}

export function useProductQuery(id: string | undefined) {
  return useQuery<Product, Error>({
    queryKey: ["product", id],
    queryFn: () => fetchProductByIdFromApi(id ?? ""),
    enabled: Boolean(id),
    retry: false,
  });
}
