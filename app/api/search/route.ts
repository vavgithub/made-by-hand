import { searchProducts } from "@/lib/shopify";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";
  if (!query) {
    return Response.json({ products: [] });
  }

  const products = await searchProducts(query, 8);
  return Response.json({
    products: products.map((product) => ({
      handle: product.handle,
      title: product.title,
      price: product.priceRange.minVariantPrice,
      image: product.featuredImage,
    })),
  });
}
