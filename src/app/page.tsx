import type { Metadata } from "next";
import ReferencePortfolio from "@/components/reference-portfolio";

export const metadata: Metadata = {
  title: "Shreya Jha — Full-Stack Software Engineer",
  description:
    "Shreya Jha builds real-time trading products and practical AI applications. Explore selected projects, experience, and open-source work.",
  openGraph: {
    title: "Shreya Jha — Full-Stack Software Engineer",
    description: "Selected work across real-time trading, applied AI, and data systems.",
    type: "website",
  },
};

export default function Page() {
  return <ReferencePortfolio />;
}
