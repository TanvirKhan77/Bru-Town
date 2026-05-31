import { StitchMenuPageView } from "@/components/StitchMenuPageView";
import { stitchMenuPages } from "@/lib/stitch-menu";

export default function MenuIndexPage() {
  return <StitchMenuPageView page={stitchMenuPages[0]} />;
}
