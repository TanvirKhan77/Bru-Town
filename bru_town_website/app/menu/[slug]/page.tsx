import { notFound } from "next/navigation";
import { StitchMenuPageView } from "@/components/StitchMenuPageView";
import { getStitchPage, stitchMenuPages } from "@/lib/stitch-menu";

export function generateStaticParams() {
  return stitchMenuPages.map((page) => ({ slug: page.slug }));
}

export const dynamicParams = false;

export default function MenuPage({ params }: { params: { slug: string } }) {
  const page = getStitchPage(params.slug);

  if (!page) {
    notFound();
  }

  return <StitchMenuPageView page={page} />;
}
