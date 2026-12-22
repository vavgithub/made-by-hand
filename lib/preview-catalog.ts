import type {
  Collection,
  CollectionWithProducts,
  Product,
  ProductImage,
  ProductListItem,
  ProductSortKey,
} from "@/lib/shopify";

const CDN = "https://cdn.shopify.com/s/files/1/0853/5005/6192/files";

function image(
  file: string,
  version: string,
  altText: string,
  width: number,
  height: number,
): ProductImage {
  return {
    url: `${CDN}/mbh-rollout-${file}.webp?v=${version}`,
    altText,
    width,
    height,
  };
}

const dachshundImages = [
  image("a1", "1797962794", "White cushion cover with black piping and an embroidered dachshund", 2560, 2560),
  image("a2", "1797962794", "Close view of the embroidered dachshund on the cushion cover", 2560, 2560),
  image("a3", "1797962794", "Dachshund cushion cover, gallery view", 2340, 2340),
  image("a4", "1797962794", "Dachshund cushion cover, gallery view", 3200, 2402),
];

const bunnyImages = [
  image("b1", "1797962794", "White cushion cover with blue piping and an embroidered bunny", 2560, 2560),
  image("b2", "1797962793", "Bunny cushion cover, gallery view", 1435, 1435),
  image("b3", "1797962794", "Bunny cushion cover, gallery view", 2548, 2548),
  image("b4", "1797962794", "Bunny cushion cover, gallery view", 2560, 2560),
  image("b5", "1797962794", "Bunny cushion cover, gallery view", 2560, 2560),
];

const lavenderImages = [
  image("c1", "1797962794", "White gift bag with lavender embroidery and cord ties", 2560, 2560),
  image("c2", "1797962794", "Close view of the lavender embroidery on the gift bag", 2560, 2560),
  image("c3", "1797962794", "Lavender gift bag, gallery view", 2560, 2560),
  image("c4", "1797962794", "Lavender gift bag, gallery view", 2560, 2560),
];

const butterflyImages = [
  image("d1", "1797962794", "White gift bag with butterfly embroidery and cord ties", 2560, 2560),
  image("d2", "1797962794", "Butterfly gift bag, gallery view", 2487, 2487),
  image("d3", "1797962794", "Butterfly gift bag, gallery view", 2560, 2560),
  image("d4", "1797962794", "Butterfly gift bag, gallery view", 2560, 2560),
];

function previewProduct({
  handle,
  title,
  amount,
  productType,
  tags,
  images,
  description,
  descriptionHtml,
}: {
  handle: string;
  title: string;
  amount: string;
  productType: string;
  tags: string[];
  images: ProductImage[];
  description: string;
  descriptionHtml: string;
}): Product {
  const price = { amount, currencyCode: "AED" };

  return {
    id: `preview:${handle}`,
    handle,
    title,
    featuredImage: images[0] ?? null,
    priceRange: { minVariantPrice: price },
    productType,
    tags,
    description,
    descriptionHtml,
    availableForSale: false,
    images,
    variants: [
      {
        id: `preview:${handle}`,
        title: "Default Title",
        availableForSale: false,
        price,
        selectedOptions: [{ name: "Title", value: "Default Title" }],
      },
    ],
  };
}

export const PREVIEW_PRODUCTS: Product[] = [
  previewProduct({
    handle: "dachshund-cushion-cover",
    title: "Hotdog Hotdog — Dachshund Cushion Cover",
    amount: "159.00",
    productType: "Cushion cover",
    tags: ["cushion", "cushion-covers"],
    images: dachshundImages,
    description:
      "A little mischief for the everyday. A playful dachshund carries a string of sausages across crisp white 300-thread-count cotton percale, finished with a fine black piped edge. Hand-embroidered from our original drawing, this 50 × 50 cm cushion cover adds a note of humour to a sofa, armchair or reading nook.",
    descriptionHtml:
      "<p>A little mischief for the everyday. A playful dachshund carries a string of sausages across crisp white 300-thread-count cotton percale, finished with a fine black piped edge.</p><p>Hand-embroidered from our original drawing, this 50 × 50 cm cushion cover adds a note of humour to a sofa, armchair or reading nook.</p><ul><li>White 300-thread-count cotton percale</li><li>Hand embroidery</li><li>50 × 50 cm</li><li>Cover only; cushion insert not included</li></ul>",
  }),
  previewProduct({
    handle: "bunny-cushion-cover",
    title: "Bunny & Berries — Cushion Cover",
    amount: "159.00",
    productType: "Cushion cover",
    tags: ["cushion", "cushion-covers"],
    images: bunnyImages,
    description:
      "A small woodland story, stitched by hand. A curious rabbit reaches towards berries on crisp white 300-thread-count cotton percale. Delicate embroidered detail brings warmth and character to bedrooms, reading corners and everyday spaces.",
    descriptionHtml:
      "<p>A small woodland story, stitched by hand. A curious rabbit reaches towards berries on crisp white 300-thread-count cotton percale. Delicate embroidered detail brings warmth and character to bedrooms, reading corners and everyday spaces.</p><ul><li>White 300-thread-count cotton percale</li><li>Hand embroidery</li><li>50 × 50 cm</li><li>Cover only; cushion insert not included</li></ul>",
  }),
  previewProduct({
    handle: "lavender-gift-bag",
    title: "Lavender — Hand-Embroidered Gift Bag",
    amount: "79.00",
    productType: "Gift bag",
    tags: ["gift bag", "gift-bags"],
    images: lavenderImages,
    description:
      "A thoughtful little wrapping for something special. Blue lavender-like blooms and green foliage are embroidered by hand on white cotton percale, with a gathered drawstring opening. Use it for a small gift, a keepsake or little everyday essentials.",
    descriptionHtml:
      "<p>A thoughtful little wrapping for something special. Blue lavender-like blooms and green foliage are embroidered by hand on white cotton percale, with a gathered drawstring opening. Use it for a small gift, a keepsake or little everyday essentials.</p><ul><li>White 300-thread-count cotton percale</li><li>Hand embroidery</li><li>18 cm tall</li><li>Drawstring opening</li><li>Bag only; pictured props not included</li></ul>",
  }),
  previewProduct({
    handle: "butterfly-gift-bag",
    title: "Butterfly — Hand-Embroidered Gift Bag",
    amount: "79.00",
    productType: "Gift bag",
    tags: ["gift bag", "gift-bags"],
    images: butterflyImages,
    description:
      "A little touch of whimsy for a meaningful gift. A hand-embroidered butterfly adorns a white cotton percale drawstring pouch, made to hold small gifts and treasured everyday objects.",
    descriptionHtml:
      "<p>A little touch of whimsy for a meaningful gift. A hand-embroidered butterfly adorns a white cotton percale drawstring pouch, made to hold small gifts and treasured everyday objects.</p><ul><li>White 300-thread-count cotton percale</li><li>Hand embroidery</li><li>18 cm tall</li><li>Drawstring opening</li><li>Bag only; pictured props not included</li></ul>",
  }),
];

export const PREVIEW_COLLECTIONS: Collection[] = [
  {
    id: "preview:cushion-covers",
    handle: "cushion-covers",
    title: "Cushion covers",
    description: "",
    image: dachshundImages[0],
  },
  {
    id: "preview:gift-bags",
    handle: "gift-bags",
    title: "Gift bags",
    description: "",
    image: lavenderImages[0],
  },
];

export function isPreviewId(id: string): boolean {
  return id.startsWith("preview:");
}

export function toListItem(product: Product): ProductListItem {
  return {
    id: product.id,
    handle: product.handle,
    title: product.title,
    featuredImage: product.featuredImage,
    priceRange: product.priceRange,
    productType: product.productType,
    tags: product.tags,
  };
}

export function sortPreviewProducts(
  products: ProductListItem[],
  sortKey: ProductSortKey,
  reverse: boolean,
): ProductListItem[] {
  const sorted = [...products].sort((a, b) => {
    if (sortKey === "PRICE") {
      return (
        Number(a.priceRange.minVariantPrice.amount) -
        Number(b.priceRange.minVariantPrice.amount)
      );
    }

    if (sortKey === "TITLE") {
      return a.title.localeCompare(b.title);
    }

    return 0;
  });

  return reverse ? sorted.reverse() : sorted;
}

export function getPreviewProducts({
  first = 24,
  sortKey = "CREATED_AT",
  reverse = true,
}: {
  first?: number;
  sortKey?: ProductSortKey;
  reverse?: boolean;
} = {}): ProductListItem[] {
  return sortPreviewProducts(
    PREVIEW_PRODUCTS.map(toListItem),
    sortKey,
    reverse,
  ).slice(0, first);
}

export function searchPreviewProducts(
  query: string,
  first = 24,
): ProductListItem[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];

  return PREVIEW_PRODUCTS.filter((product) => {
    const haystack = [product.title, product.handle, product.productType, ...product.tags]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  })
    .map(toListItem)
    .slice(0, first);
}

export function getPreviewProductByHandle(handle: string): Product | null {
  return PREVIEW_PRODUCTS.find((product) => product.handle === handle) ?? null;
}

export function getPreviewCollectionByHandle(
  handle: string,
  first = 24,
): CollectionWithProducts | null {
  const collection = PREVIEW_COLLECTIONS.find((item) => item.handle === handle);
  if (!collection) return null;

  const products = PREVIEW_PRODUCTS.filter((product) =>
    handle === "cushion-covers"
      ? product.productType === "Cushion cover"
      : handle === "gift-bags"
        ? product.productType === "Gift bag"
        : false,
  )
    .map(toListItem)
    .slice(0, first);

  return { ...collection, products };
}
