import type { ProductSortKey } from "@/lib/shopify";

export const sortOptions = [
  { value: "newest", label: "Newest first" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "title", label: "Alphabetical" },
] as const;

export type SortValue = (typeof sortOptions)[number]["value"];

export const DEFAULT_SORT: SortValue = "newest";

const sortQueries: Record<
  SortValue,
  { sortKey: ProductSortKey; reverse: boolean }
> = {
  newest: { sortKey: "CREATED_AT", reverse: true },
  "price-low": { sortKey: "PRICE", reverse: false },
  "price-high": { sortKey: "PRICE", reverse: true },
  title: { sortKey: "TITLE", reverse: false },
};

export function parseSort(value: string | string[] | undefined): SortValue {
  const candidate = Array.isArray(value) ? value[0] : value;
  const match = sortOptions.find((option) => option.value === candidate);
  return match?.value ?? DEFAULT_SORT;
}

export function sortToQuery(value: SortValue) {
  return sortQueries[value];
}
