import type { Metadata } from "next";
import Experience from "@/components/Experience";
import { brideWedding } from "@/config/wedding";

export const metadata: Metadata = {
  title: brideWedding.seo.title,
  description: brideWedding.seo.description,
  openGraph: {
    type: "website",
    title: brideWedding.seo.title,
    description: brideWedding.seo.description,
    siteName: `${brideWedding.bride.name} & ${brideWedding.groom.name}`,
    locale: "en_IN",
  },
};

export default function BridePage() {
  return <Experience side="bride" />;
}
