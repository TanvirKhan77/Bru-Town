import { notFound } from "next/navigation";
import { ProductDetailPageClient } from "@/components/ProductDetailPageClient";
import { getStitchPage, stitchMenuPages } from "@/lib/stitch-menu";

export function generateStaticParams() {
  return stitchMenuPages.flatMap((page) =>
    page.categories.flatMap((category) =>
      category.items.map((item) => ({
        slug: page.slug,
        itemId: item.id
      }))
    )
  );
}

export const dynamicParams = false;

export default function ProductDetailPage({
  params
}: {
  params: { slug: string; itemId: string };
}) {
  const page = getStitchPage(params.slug);
  if (!page) notFound();

  const category = page.categories.find((entry) =>
    entry.items.some((item) => item.id === params.itemId)
  );
  if (!category) notFound();

  const item = category.items.find((entry) => entry.id === params.itemId);
  if (!item) notFound();

  const relatedItems = category.items.filter((entry) => entry.id !== params.itemId);

  return (
    <ProductDetailPageClient
      categoryTitle={category.title}
      item={item}
      page={page}
      relatedItems={relatedItems}
    />
  );
}
