import type { Metadata } from "next";
import "./globals.css";
import InteractiveFx from "@/components/interactive-fx";

export const metadata: Metadata = {
  title: "Cinde Mas Kalifatuhayashad'ain W.W. | Portfolio",
  description: "Personal portfolio of Cinde — Student, Web Developer, and Network Engineer.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body><InteractiveFx />{children}</body></html>;
}