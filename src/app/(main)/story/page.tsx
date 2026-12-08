import type { Metadata } from "next";
import Story from "@/components/Story";

export const metadata: Metadata = {
  title: "Story",
  description:
    "A family-run merchant services company in California. The story behind Generosity Pays — what we do, why we do it, and the Relay For Life team that started it.",
  openGraph: {
    title: "Story · Generosity Pays",
    description:
      "A family-run merchant services company in California. The story behind Generosity Pays — what we do, why we do it, and the Relay For Life team that started it.",
    type: "article",
  },
};

export default function StoryPage() {
  return <Story />;
}
