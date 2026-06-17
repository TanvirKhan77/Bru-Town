import type { Metadata } from "next";
import { NervosaPage } from "@/components/nervosa/NervosaPage";

export const metadata: Metadata = {
  title: "Nervosa Menu | BruTown Cafe",
  description: "Breakfast, coffee, chilled drinks, pastry, starters, sandwiches, and mains from Nervosa by BruTown."
};

export default function NervosaRoute() {
  return <NervosaPage />;
}
