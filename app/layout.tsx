import type { Metadata } from "next";
import Script from "next/script";
import { Nunito_Sans, Rubik } from "next/font/google";
import "./globals.css";

const poppins = Rubik({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const beVietnam = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aventra Teknologi",
  description:
    "Isi ulang, tagihan, dan voucher game dengan total yang tampil sebelum bayar via QRIS.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${poppins.variable} ${beVietnam.variable}`}>
      <body>
        {children}
        <Script src="/aventrateknologi.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
