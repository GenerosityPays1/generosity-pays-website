import type { Metadata } from "next";
import ImpactPage from "@/components/ImpactPage";

export const metadata: Metadata = {
  title: "Our Impact | Generosity Pays",
  description:
    "See the real-time impact of Generosity Pays merchants. Every transaction generates donations for charities and nonprofits nationwide.",
  openGraph: {
    title: "Our Impact | Generosity Pays",
    description:
      "Through everyday payment processing, Generosity Pays merchants have generated meaningful donations for charities and nonprofits.",
  },
};

export default function ImpactPageRoute() {
  return <ImpactPage />;
}
