import { request } from "./services/http";
import type { LookupKind, LookupOption, Product, ProductInput, ProductLookups } from "./types";

export const productService = {
  list: () => request<Product[]>("/api/products"),
  create: (input: ProductInput) =>
    request<Product>("/api/products", { method: "POST", body: JSON.stringify(input) }),
  update: (id: string, input: ProductInput) =>
    request<Product>(`/api/products/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(input) }),
  remove: (id: string) => request<void>(`/api/products/${encodeURIComponent(id)}`, { method: "DELETE" }),
};

export const loadProductLookups = () => request<ProductLookups>("/api/lookups");

export const createLookup = (kind: LookupKind, nome: string) =>
  request<LookupOption>(`/api/lookups/${kind}`, { method: "POST", body: JSON.stringify({ nome }) });
