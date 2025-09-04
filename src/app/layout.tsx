import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Blog",
  description: "A minimal MDX blog on Next.js 15",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full bg-white text-zinc-900 antialiased">
      <body className="min-h-screen mx-auto max-w-3xl px-6 py-10">{children}</body>
    </html>
  );
}
