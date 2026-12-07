import { serverFetch } from "@/lib/api/server";
import type { Product } from "@/shared/types";

interface CatalogResponse {
  products: Product[];
  total?: number;
}

export async function getCatalogProducts(query: URLSearchParams): Promise<CatalogResponse> {
  try {
    return await serverFetch<CatalogResponse>(`products?${query}`);
  } catch (error) {
    // The catalog endpoint returns 404 when no products match.
    if (error instanceof Error && "status" in error && error.status === 404) {
      return { products: [], total: 0 };
    }
    throw error;
  }
}
