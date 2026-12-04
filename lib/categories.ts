import {
  getCollectionByHandle,
  getProducts,
  type ProductListItem,
} from "@/lib/shopify";

export type LaunchCategory = "cushions" | "bags";

const handles: Record<LaunchCategory, string> = {
  cushions: "cushion-covers",
  bags: "gift-bags",
};

function matches(product: ProductListItem, category: LaunchCategory): boolean {
  const haystack = [product.title, product.productType, ...product.tags]
    .join(" ")
    .toLowerCase();

  if (category === "cushions") {
    return /cushion|pillow cover/.test(haystack);
  }

  return /gift bag|gift-bag|favour bag|favor bag/.test(haystack);
}

export async function getLaunchProducts(
  category: LaunchCategory,
): Promise<ProductListItem[]> {
  const collection = await getCollectionByHandle(handles[category], 24);
  if (collection && collection.products.length > 0) {
    return collection.products;
  }

  const products = await getProducts({ first: 50 });
  return products.filter((product) => matches(product, category));
}
