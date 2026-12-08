import type { Metadata } from "next";
import TimelinePortfolio from "@/components/timeline-portfolio";

export const metadata: Metadata = {
  title: "Shreya Jha — Full-Stack Engineer & AI Applications",
  description:
    "Selected full-stack engineering experience and projects across real-time trading, applied AI, and data systems.",
  openGraph: {
    title: "Shreya Jha — Full-Stack Engineer",
    description:
      "Selected work across real-time trading, applied AI, and data systems.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shreya Jha — Full-Stack Engineer",
    description: "Selected work across real-time trading, applied AI, and data systems.",
  },
};

export default function Page() {
  return <TimelinePortfolio />;
}
