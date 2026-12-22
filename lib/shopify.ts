import { displayCopy, displayHtml, displayTitle } from "@/lib/display-copy";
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
const BUYER_COUNTRY = "AE";

export function isShopifyConfigured(): boolean {
  return Boolean(domain && storefrontAccessToken);
}

export const LAUNCH_COLLECTION_HANDLES = [
  "cushion-covers",
  "gift-bags",
] as const;

export const LAUNCH_PRODUCT_HANDLES = [
  "dachshund-cushion-cover",
  "bunny-cushion-cover",
  "lavender-gift-bag",
  "butterfly-gift-bag",
] as const;

export const CHECKOUT_OPEN = false;

export function isLaunchCollectionHandle(handle: string): boolean {
  return (LAUNCH_COLLECTION_HANDLES as readonly string[]).includes(handle);
}

export function isLaunchProductHandle(handle: string): boolean {
  return (LAUNCH_PRODUCT_HANDLES as readonly string[]).includes(handle);
}

export function isPreviewCartFallbackOpen(): boolean {
  return isShopifyConfigured() && !CHECKOUT_OPEN;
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

export type CartWarning = {
  code: string;
  message: string;
  target: string | null;
};

export type CartLine = {
  id: string;
  quantity: number;
  cost: {
    amountPerQuantity: Money;
    subtotalAmount: Money;
    totalAmount: Money;
  };
  merchandise: {
    id: string;
    title: string;
    price: Money;
    image: ProductImage | null;
    product: { title: string; handle: string };
    selectedOptions: Array<{ name: string; value: string }>;
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  buyerIdentity: { countryCode: string | null };
  estimated: boolean;
  warnings: CartWarning[];
  cost: {
    subtotalAmount: Money;
    totalAmount: Money;
  };
  lines: CartLine[];
};

export type PublicCart = Omit<Cart, "id" | "checkoutUrl">;

export function publicCartLineId(lineId: string): string {
  return lineId.split("?")[0] ?? lineId;
}

function publicWarningTarget(target: string | null): string | null {
  if (!target) return null;
  if (target.includes("/Cart/") || /[?&]cart=/.test(target)) return null;
  return publicCartLineId(target);
}

export function toPublicWarnings(warnings: CartWarning[]): CartWarning[] {
  return warnings.map((warning) => ({
    code: warning.code,
    message: warning.message,
    target: publicWarningTarget(warning.target),
  }));
}

export function toPublicCart(cart: Cart): PublicCart {
  return {
    totalQuantity: cart.totalQuantity,
    buyerIdentity: cart.buyerIdentity,
    estimated: cart.estimated,
    warnings: toPublicWarnings(cart.warnings),
    cost: cart.cost,
    lines: cart.lines.map((line) => ({
      ...line,
      id: publicCartLineId(line.id),
    })),
  };
}

export type CartMutationResult = {
  cart: Cart;
  warnings: CartWarning[];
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
    buyerIdentity {
      countryCode
    }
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
          amountPerQuantity {
            amount
            currencyCode
          }
          subtotalAmount {
            amount
            currencyCode
          }
          totalAmount {
            amount
            currencyCode
          }
        }
        merchandise {
          ... on ProductVariant {
            id
            title
            price {
              amount
              currencyCode
            }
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

type RawCart = Omit<Cart, "lines" | "estimated" | "warnings" | "buyerIdentity"> & {
  buyerIdentity?: { countryCode: string | null } | null;
  lines: { nodes: CartLine[] };
};

function normalizeListItem(product: ProductListItem): ProductListItem {
  return {
    ...product,
    title: displayTitle(product.title),
  };
}

function normalizeProduct(product: Product): Product {
  return {
    ...product,
    ...normalizeListItem(product),
    description: displayCopy(product.description),
    descriptionHtml: displayHtml(product.descriptionHtml),
    images: product.images.map((image) => ({
      ...image,
      altText: image.altText ? displayCopy(image.altText) : image.altText,
    })),
  };
}

function normalizeCart(
  cart: RawCart | null,
  warnings: CartWarning[] = [],
): Cart | null {
  if (!cart) return null;

  return {
    ...cart,
    estimated: false,
    warnings,
    buyerIdentity: {
      countryCode: cart.buyerIdentity?.countryCode ?? null,
    },
    lines: cart.lines.nodes.map((line) => ({
      ...line,
      merchandise: {
        ...line.merchandise,
        title: displayTitle(line.merchandise.title),
        product: {
          ...line.merchandise.product,
          title: displayTitle(line.merchandise.product.title),
        },
      },
    })),
  };
}

export function cartHasZeroShopifyTotal(
  cart: Pick<PublicCart, "estimated" | "lines" | "totalQuantity" | "cost">,
): boolean {
  if (cart.estimated || cart.lines.length === 0) return false;

  const subtotal = Number(cart.cost.subtotalAmount.amount);
  return (
    cart.totalQuantity < 1 ||
    subtotal === 0 ||
    cart.lines.some(
      (line) =>
        line.quantity < 1 || Number(line.cost.totalAmount.amount) === 0,
    )
  );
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
      ? getPreviewProducts({ first, sortKey, reverse }).map(normalizeListItem)
      : [];
  }

  const data = await shopifyFetch<{ products: { nodes: ProductListItem[] } }>({
    query: `
      ${PRODUCT_LIST_FRAGMENT}
      query GetProducts($first: Int!, $sortKey: ProductSortKeys!, $reverse: Boolean!) @inContext(country: AE) {
        products(first: $first, sortKey: $sortKey, reverse: $reverse) {
          nodes {
            ...ProductListItem
          }
        }
      }
    `,
    variables: { first, sortKey, reverse },
  });

  return data.products.nodes.map(normalizeListItem);
}

export async function searchProducts(
  query: string,
  first = 24,
): Promise<ProductListItem[]> {
  if (!isShopifyConfigured()) {
    return isReviewPreviewEnabled()
      ? searchPreviewProducts(query, first).map(normalizeListItem)
      : [];
  }

  const data = await shopifyFetch<{ products: { nodes: ProductListItem[] } }>({
    query: `
      ${PRODUCT_LIST_FRAGMENT}
      query SearchProducts($query: String!, $first: Int!) @inContext(country: AE) {
        products(first: $first, query: $query) {
          nodes {
            ...ProductListItem
          }
        }
      }
    `,
    variables: { query, first },
  });

  return data.products.nodes.map(normalizeListItem);
}

export async function getCollections(first = 20): Promise<Collection[]> {
  if (!isShopifyConfigured()) {
    return isReviewPreviewEnabled()
      ? PREVIEW_COLLECTIONS.filter((collection) =>
          isLaunchCollectionHandle(collection.handle),
        ).map((collection) => ({
          ...collection,
          title: displayTitle(collection.title),
          description: displayCopy(collection.description),
        }))
      : [];
  }

  const data = await shopifyFetch<{ collections: { nodes: Collection[] } }>({
    query: `
      query GetCollections($first: Int!) @inContext(country: AE) {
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

  return data.collections.nodes
    .filter((collection) => isLaunchCollectionHandle(collection.handle))
    .map((collection) => ({
      ...collection,
      title: displayTitle(collection.title),
      description: displayCopy(collection.description),
    }));
}

export async function getCollectionByHandle(
  handle: string,
  first = 24,
): Promise<CollectionWithProducts | null> {
  if (!isLaunchCollectionHandle(handle)) return null;

  if (!isShopifyConfigured()) {
    return isReviewPreviewEnabled()
      ? (() => {
          const collection = getPreviewCollectionByHandle(handle, first);
          if (!collection) return null;
          return {
            ...collection,
            title: displayTitle(collection.title),
            description: displayCopy(collection.description),
            products: collection.products.map(normalizeListItem),
          };
        })()
      : null;
  }

  const data = await shopifyFetch<{
    collection:
      | (Collection & { products: { nodes: ProductListItem[] } })
      | null;
  }>({
    query: `
      ${PRODUCT_LIST_FRAGMENT}
      query GetCollection($handle: String!, $first: Int!) @inContext(country: AE) {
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
    title: displayTitle(data.collection.title),
    description: displayCopy(data.collection.description),
    products: data.collection.products.nodes.map(normalizeListItem),
  };
}

export async function getProductByHandle(handle: string): Promise<Product | null> {
  if (!isShopifyConfigured()) {
    return isReviewPreviewEnabled()
      ? (() => {
          const product = getPreviewProductByHandle(handle);
          return product ? normalizeProduct(product) : null;
        })()
      : null;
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
      query GetProduct($handle: String!) @inContext(country: AE) {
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

  return normalizeProduct({
    ...data.product,
    images: data.product.images.nodes,
    variants: data.product.variants.nodes,
  });
}

export async function getLaunchVariant(variantId: string): Promise<{
  product: Product;
  variant: ProductVariant;
} | null> {
  if (!isShopifyConfigured() || variantId.startsWith("preview:")) return null;

  const data = await shopifyFetch<{
    node:
      | (ProductVariant & {
          product: { handle: string };
        })
      | null;
  }>({
    query: `
      query GetLaunchVariant($id: ID!) @inContext(country: AE) {
        node(id: $id) {
          ... on ProductVariant {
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
            product {
              handle
            }
          }
        }
      }
    `,
    variables: { id: variantId },
  });

  const handle = data.node?.product.handle;
  if (!data.node || !handle || !isLaunchProductHandle(handle)) return null;

  const product = await getProductByHandle(handle);
  const variant = product?.variants.find((item) => item.id === variantId);
  if (!product || !variant) return null;

  const collections = await Promise.all(
    LAUNCH_COLLECTION_HANDLES.map((collectionHandle) =>
      getCollectionByHandle(collectionHandle),
    ),
  );
  const inLaunchCollection = collections.some((collection) =>
    collection?.products.some((item) => item.handle === handle),
  );
  if (!inLaunchCollection) return null;

  return { product, variant };
}

export function canUsePreviewCartFallback(
  productHandle: string,
  availableForSale: boolean,
): boolean {
  return (
    isPreviewCartFallbackOpen() &&
    isLaunchProductHandle(productHandle) &&
    !availableForSale
  );
}

const CART_MUTATION_FIELDS = `
  cart {
    ...CartDetails
  }
  userErrors {
    code
    field
    message
  }
  warnings {
    code
    message
    target
  }
`;

type CartUserError = {
  code?: string | null;
  field?: string[] | null;
  message: string;
};

type RawCartMutation = {
  cart: RawCart | null;
  userErrors: CartUserError[];
  warnings?: CartWarning[] | null;
};

function mutationResult(
  payload: RawCartMutation,
  fallback: string,
): CartMutationResult {
  if (payload.userErrors.length) {
    throw new Error(payload.userErrors[0].message);
  }
  if (!payload.cart) throw new Error(fallback);

  const warnings = payload.warnings ?? [];
  const cart = normalizeCart(payload.cart, warnings);
  if (!cart) throw new Error(fallback);
  return { cart, warnings };
}

export async function getCart(cartId: string): Promise<Cart | null> {
  if (!isShopifyConfigured()) return null;

  const data = await shopifyFetch<{ cart: RawCart | null }>({
    query: `
      ${CART_FRAGMENT}
      query GetCart($cartId: ID!) @inContext(country: AE) {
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
): Promise<CartMutationResult> {
  if (!isShopifyConfigured() || merchandiseId.startsWith("preview:")) {
    throw new Error("Purchase is unavailable in this review preview.");
  }

  const data = await shopifyFetch<{ cartCreate: RawCartMutation }>({
    query: `
      ${CART_FRAGMENT}
      mutation CreateCart($lines: [CartLineInput!]!, $buyerIdentity: CartBuyerIdentityInput!) @inContext(country: AE) {
        cartCreate(input: { lines: $lines, buyerIdentity: $buyerIdentity }) {
          ${CART_MUTATION_FIELDS}
        }
      }
    `,
    variables: {
      lines: [{ merchandiseId, quantity }],
      buyerIdentity: { countryCode: BUYER_COUNTRY },
    },
  });

  return mutationResult(data.cartCreate, "Failed to create cart");
}

export async function updateCartBuyerIdentity(
  cartId: string,
): Promise<CartMutationResult> {
  const data = await shopifyFetch<{
    cartBuyerIdentityUpdate: RawCartMutation;
  }>({
    query: `
      ${CART_FRAGMENT}
      mutation UpdateCartBuyerIdentity($cartId: ID!, $buyerIdentity: CartBuyerIdentityInput!) @inContext(country: AE) {
        cartBuyerIdentityUpdate(cartId: $cartId, buyerIdentity: $buyerIdentity) {
          ${CART_MUTATION_FIELDS}
        }
      }
    `,
    variables: {
      cartId,
      buyerIdentity: { countryCode: BUYER_COUNTRY },
    },
  });

  return mutationResult(
    data.cartBuyerIdentityUpdate,
    "Failed to set the cart buyer country",
  );
}

export async function addCartLine(
  cartId: string,
  merchandiseId: string,
  quantity: number,
): Promise<CartMutationResult> {
  const data = await shopifyFetch<{ cartLinesAdd: RawCartMutation }>({
    query: `
      ${CART_FRAGMENT}
      mutation AddCartLine($cartId: ID!, $lines: [CartLineInput!]!) @inContext(country: AE) {
        cartLinesAdd(cartId: $cartId, lines: $lines) {
          ${CART_MUTATION_FIELDS}
        }
      }
    `,
    variables: { cartId, lines: [{ merchandiseId, quantity }] },
  });

  return mutationResult(data.cartLinesAdd, "Failed to add item to cart");
}

export async function updateCartLine(
  cartId: string,
  lineId: string,
  quantity: number,
): Promise<CartMutationResult> {
  const data = await shopifyFetch<{ cartLinesUpdate: RawCartMutation }>({
    query: `
      ${CART_FRAGMENT}
      mutation UpdateCartLine($cartId: ID!, $lines: [CartLineUpdateInput!]!) @inContext(country: AE) {
        cartLinesUpdate(cartId: $cartId, lines: $lines) {
          ${CART_MUTATION_FIELDS}
        }
      }
    `,
    variables: { cartId, lines: [{ id: lineId, quantity }] },
  });

  return mutationResult(data.cartLinesUpdate, "Failed to update cart");
}

export async function removeCartLine(
  cartId: string,
  lineId: string,
): Promise<CartMutationResult> {
  const data = await shopifyFetch<{ cartLinesRemove: RawCartMutation }>({
    query: `
      ${CART_FRAGMENT}
      mutation RemoveCartLine($cartId: ID!, $lineIds: [ID!]!) @inContext(country: AE) {
        cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
          ${CART_MUTATION_FIELDS}
        }
      }
    `,
    variables: { cartId, lineIds: [lineId] },
  });

  return mutationResult(data.cartLinesRemove, "Failed to remove cart item");
}

export function formatMoney(money: Money): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: money.currencyCode,
  }).format(Number(money.amount));
}
