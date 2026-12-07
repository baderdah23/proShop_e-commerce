import { getCatalogProducts } from "@/features/products";

export async function GET(request: Request) {
  const search = new URL(request.url).searchParams.get("search")?.trim();
  if (!search) return Response.json({ products: [] });

  try {
    const { products } = await getCatalogProducts(
      new URLSearchParams({ search, limit: "6" }),
    );
    return Response.json({
      products: products.map(({ product_id, slug, name, image_url }) => ({
        product_id, slug, name, image_url,
      })),
    });
  } catch (error) {
    console.error("Catalog search request failed", error);
    return Response.json({ message: "تعذّر تحميل نتائج البحث" }, { status: 502 });
  }
}
