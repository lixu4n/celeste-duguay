import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Céleste",
  description: "Céleste Duguay’s software engineering experience, projects, and technical skills.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
