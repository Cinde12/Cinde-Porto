import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cinde Mas Kalifatuhayashad'ain W.W. | Portfolio",
  description: "Personal portfolio of Cinde — Student, Web Developer, and Network Engineer.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}