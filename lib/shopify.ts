import {
  getPreviewCollectionByHandle,
  getPreviewProductByHandle,
  getPreviewProducts,
  PREVIEW_COLLECTIONS,
  searchPreviewProducts,
} from "@/lib/preview-catalog";

const domain = process.env.SHOPIFY_STORE_DOMAIN;
const storefrontAccessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

const API_VERSION = "2026-04";

export function isShopifyConfigured(): boolean {
  return Boolean(domain && storefrontAccessToken);
}

export const LAUNCH_COLLECTION_HANDLES = [
  "cushion-covers",
  "gift-bags",
] as const;

export function isLaunchCollectionHandle(handle: string): boolean {
  return (LAUNCH_COLLECTION_HANDLES as readonly string[]).includes(handle);
}

type ShopifyFetchOptions = {
  query: string;
  variables?: Record<string, unknown>;
  cache?: RequestCache;
};

export async function shopifyFetch<T>({
  query,
  variables = {},
  cache = "no-store",
}: ShopifyFetchOptions): Promise<T> {
  if (!domain || !storefrontAccessToken) {
    throw new Error(
      "Missing SHOPIFY_STORE_DOMAIN or SHOPIFY_STOREFRONT_ACCESS_TOKEN in .env.local",
    );
  }

  const response = await fetch(`https://${domain}/api/${API_VERSION}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": storefrontAccessToken,
    },
    body: JSON.stringify({ query, variables }),
    cache,
  });

  if (!response.ok) {
    throw new Error(`Shopify Storefront API error: ${response.status}`);
  }

  const json = (await response.json()) as {
    data?: T;
    errors?: Array<{ message: string }>;
  };

  if (json.errors?.length) {
    throw new Error(json.errors.map((error) => error.message).join(", "));
  }

  if (!json.data) {
    throw new Error("No data returned from Shopify Storefront API");
  }

  return json.data;
}

export type Money = {
  amount: string;
  currencyCode: string;
};

export type ProductImage = {
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
};

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
  selectedOptions: Array<{ name: string; value: string }>;
};

export type ProductListItem = {
  id: string;
  handle: string;
  title: string;
  featuredImage: ProductImage | null;
  priceRange: { minVariantPrice: Money };
  productType: string;
  tags: string[];
};

export type Product = ProductListItem & {
  description: string;
  descriptionHtml: string;
  availableForSale: boolean;
  images: ProductImage[];
  variants: ProductVariant[];
};

export type Collection = {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: ProductImage | null;
};

export type CollectionWithProducts = Collection & {
  products: ProductListItem[];
};

export type ProductSortKey =
  | "CREATED_AT"
  | "PRICE"
  | "TITLE"
  | "BEST_SELLING"
  | "RELEVANCE";

export type CartLine = {
  id: string;
  quantity: number;
  cost: { totalAmount: Money };
  merchandise: {
    id: string;
    title: string;
    image: ProductImage | null;
    product: { title: string; handle: string };
    selectedOptions: Array<{ name: string; value: string }>;
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: {
    subtotalAmount: Money;
    totalAmount: Money;
  };
  lines: CartLine[];
};

const PRODUCT_LIST_FRAGMENT = `
  fragment ProductListItem on Product {
    id
    handle
    title
    featuredImage {
      url
      altText
      width
      height
    }
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    productType
    tags
  }
`;

const CART_FRAGMENT = `
  fragment CartDetails on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount {
        amount
        currencyCode
      }
      totalAmount {
        amount
        currencyCode
      }
    }
    lines(first: 100) {
      nodes {
        id
        quantity
        cost {
          totalAmount {
            amount
            currencyCode
          }
        }
        merchandise {
          ... on ProductVariant {
            id
            title
            selectedOptions {
              name
              value
            }
            image {
              url
              altText
              width
              height
            }
            product {
              title
              handle
            }
          }
        }
      }
    }
  }
`;

type RawCart = Omit<Cart, "lines"> & { lines: { nodes: CartLine[] } };

function normalizeCart(cart: RawCart | null): Cart | null {
  if (!cart) return null;
  return { ...cart, lines: cart.lines.nodes };
}

export function isReviewPreviewEnabled(): boolean {
  return (
    !isShopifyConfigured() &&
    process.env.NODE_ENV !== "production" &&
    process.env.REVIEW_PREVIEW_CATALOG !== "0"
  );
}

export function isPreviewCatalogActive(): boolean {
  return isReviewPreviewEnabled();
}

export async function getProducts({
  first = 24,
  sortKey = "CREATED_AT",
  reverse = true,
}: {
  first?: number;
  sortKey?: ProductSortKey;
  reverse?: boolean;
} = {}): Promise<ProductListItem[]> {
  if (!isShopifyConfigured()) {
    return isReviewPreviewEnabled()
      ? getPreviewProducts({ first, sortKey, reverse })
      : [];
  }

  const data = await shopifyFetch<{ products: { nodes: ProductListItem[] } }>({
    query: `
      ${PRODUCT_LIST_FRAGMENT}
      query GetProducts($first: Int!, $sortKey: ProductSortKeys!, $reverse: Boolean!) {
        products(first: $first, sortKey: $sortKey, reverse: $reverse) {
          nodes {
            ...ProductListItem
          }
        }
      }
    `,
    variables: { first, sortKey, reverse },
  });

  return data.products.nodes;
}

export async function searchProducts(
  query: string,
  first = 24,
): Promise<ProductListItem[]> {
  if (!isShopifyConfigured()) {
    return isReviewPreviewEnabled() ? searchPreviewProducts(query, first) : [];
  }

  const data = await shopifyFetch<{ products: { nodes: ProductListItem[] } }>({
    query: `
      ${PRODUCT_LIST_FRAGMENT}
      query SearchProducts($query: String!, $first: Int!) {
        products(first: $first, query: $query) {
          nodes {
            ...ProductListItem
          }
        }
      }
    `,
    variables: { query, first },
  });

  return data.products.nodes;
}

export async function getCollections(first = 20): Promise<Collection[]> {
  if (!isShopifyConfigured()) {
    return isReviewPreviewEnabled()
      ? PREVIEW_COLLECTIONS.filter((collection) =>
          isLaunchCollectionHandle(collection.handle),
        )
      : [];
  }

  const data = await shopifyFetch<{ collections: { nodes: Collection[] } }>({
    query: `
      query GetCollections($first: Int!) {
        collections(first: $first) {
          nodes {
            id
            handle
            title
            description
            image {
              url
              altText
              width
              height
            }
          }
        }
      }
    `,
    variables: { first },
  });

  return data.collections.nodes.filter((collection) =>
    isLaunchCollectionHandle(collection.handle),
  );
}

export async function getCollectionByHandle(
  handle: string,
  first = 24,
): Promise<CollectionWithProducts | null> {
  if (!isLaunchCollectionHandle(handle)) return null;

  if (!isShopifyConfigured()) {
    return isReviewPreviewEnabled()
      ? getPreviewCollectionByHandle(handle, first)
      : null;
  }

  const data = await shopifyFetch<{
    collection:
      | (Collection & { products: { nodes: ProductListItem[] } })
      | null;
  }>({
    query: `
      ${PRODUCT_LIST_FRAGMENT}
      query GetCollection($handle: String!, $first: Int!) {
        collection(handle: $handle) {
          id
          handle
          title
          description
          image {
            url
            altText
            width
            height
          }
          products(first: $first) {
            nodes {
              ...ProductListItem
            }
          }
        }
      }
    `,
    variables: { handle, first },
  });

  if (!data.collection) return null;

  return {
    ...data.collection,
    products: data.collection.products.nodes,
  };
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  if (!isShopifyConfigured()) {
    return isReviewPreviewEnabled() ? getPreviewProductByHandle(handle) : null;
  }

  const data = await shopifyFetch<{
    product:
      | (Omit<Product, "images" | "variants"> & {
          images: { nodes: ProductImage[] };
          variants: { nodes: ProductVariant[] };
        })
      | null;
  }>({
    query: `
      ${PRODUCT_LIST_FRAGMENT}
      query GetProduct($handle: String!) {
        product(handle: $handle) {
          ...ProductListItem
          description
          descriptionHtml
          availableForSale
          images(first: 10) {
            nodes {
              url
              altText
              width
              height
            }
          }
          variants(first: 100) {
            nodes {
              id
              title
              availableForSale
              price {
                amount
                currencyCode
              }
              selectedOptions {
                name
                value
              }
            }
          }
        }
      }
    `,
    variables: { handle },
  });

  if (!data.product) return null;

  return {
    ...data.product,
    images: data.product.images.nodes,
    variants: data.product.variants.nodes,
  };
}

export async function getCart(cartId: string): Promise<Cart | null> {
  if (!isShopifyConfigured()) return null;

  const data = await shopifyFetch<{ cart: RawCart | null }>({
    query: `
      ${CART_FRAGMENT}
      query GetCart($cartId: ID!) {
        cart(id: $cartId) {
          ...CartDetails
        }
      }
    `,
    variables: { cartId },
  });

  return normalizeCart(data.cart);
}

export async function createCart(
  merchandiseId: string,
  quantity: number,
): Promise<Cart> {
  if (!isShopifyConfigured() || merchandiseId.startsWith("preview:")) {
    throw new Error("Purchase is unavailable in this review preview.");
  }

  const data = await shopifyFetch<{
    cartCreate: { cart: RawCart | null; userErrors: Array<{ message: string }> };
  }>({
    query: `
      ${CART_FRAGMENT}
      mutation CreateCart($lines: [CartLineInput!]!) {
        cartCreate(input: { lines: $lines }) {
          cart {
            ...CartDetails
          }
          userErrors {
            message
          }
        }
      }
    `,
    variables: { lines: [{ merchandiseId, quantity }] },
  });

  const { cart, userErrors } = data.cartCreate;
  if (userErrors.length) throw new Error(userErrors[0].message);
  if (!cart) throw new Error("Failed to create cart");

  return normalizeCart(cart)!;
}

export async function addCartLine(
  cartId: string,
  merchandiseId: string,
  quantity: number,
): Promise<Cart> {
  const data = await shopifyFetch<{
    cartLinesAdd: {
      cart: RawCart | null;
      userErrors: Array<{ message: string }>;
    };
  }>({
    query: `
      ${CART_FRAGMENT}
      mutation AddCartLine($cartId: ID!, $lines: [CartLineInput!]!) {
        cartLinesAdd(cartId: $cartId, lines: $lines) {
          cart {
            ...CartDetails
          }
          userErrors {
            message
          }
        }
      }
    `,
    variables: { cartId, lines: [{ merchandiseId, quantity }] },
  });

  const { cart, userErrors } = data.cartLinesAdd;
  if (userErrors.length) throw new Error(userErrors[0].message);
  if (!cart) throw new Error("Failed to add item to cart");

  return normalizeCart(cart)!;
}

export async function updateCartLine(
  cartId: string,
  lineId: string,
  quantity: number,
): Promise<Cart> {
  const data = await shopifyFetch<{
    cartLinesUpdate: {
      cart: RawCart | null;
      userErrors: Array<{ message: string }>;
    };
  }>({
    query: `
      ${CART_FRAGMENT}
      mutation UpdateCartLine($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
        cartLinesUpdate(cartId: $cartId, lines: $lines) {
          cart {
            ...CartDetails
          }
          userErrors {
            message
          }
        }
      }
    `,
    variables: { cartId, lines: [{ id: lineId, quantity }] },
  });

  const { cart, userErrors } = data.cartLinesUpdate;
  if (userErrors.length) throw new Error(userErrors[0].message);
  if (!cart) throw new Error("Failed to update cart");

  return normalizeCart(cart)!;
}

export async function removeCartLine(
  cartId: string,
  lineId: string,
): Promise<Cart> {
  const data = await shopifyFetch<{
    cartLinesRemove: {
      cart: RawCart | null;
      userErrors: Array<{ message: string }>;
    };
  }>({
    query: `
      ${CART_FRAGMENT}
      mutation RemoveCartLine($cartId: ID!, $lineIds: [ID!]!) {
        cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
          cart {
            ...CartDetails
          }
          userErrors {
            message
          }
        }
      }
    `,
    variables: { cartId, lineIds: [lineId] },
  });

  const { cart, userErrors } = data.cartLinesRemove;
  if (userErrors.length) throw new Error(userErrors[0].message);
  if (!cart) throw new Error("Failed to remove cart item");

  return normalizeCart(cart)!;
}

export function formatMoney(money: Money): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: money.currencyCode,
  }).format(Number(money.amount));
}
