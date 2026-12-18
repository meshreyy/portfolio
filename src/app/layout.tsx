import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/meshreyy"),
  title: {
    default: "Shreya Jha — Full-Stack Software Engineer",
    template: "%s | Shreya Jha",
  },
  description:
    "Shreya Jha builds real-time trading products and practical AI applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn("min-h-screen antialiased", geist.variable, geistMono.variable)}>
        {children}
      </body>
    </html>
  );
}
