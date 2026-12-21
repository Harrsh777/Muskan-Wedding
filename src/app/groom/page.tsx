import type { Metadata } from "next";
import Experience from "@/components/Experience";
import { wedding } from "@/config/wedding";

export const metadata: Metadata = {
  title: `${wedding.bride.name} & ${wedding.groom.name} · Groom's Side Wedding Invitation`,
  description: wedding.seo.description,
  openGraph: {
    type: "website",
    title: `${wedding.bride.name} & ${wedding.groom.name} · Groom's Side Wedding Invitation`,
    description: wedding.seo.description,
    siteName: `${wedding.bride.name} & ${wedding.groom.name}`,
    locale: "en_IN",
  },
};

export default function GroomPage() {
  return <Experience side="groom" />;
}
