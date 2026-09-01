import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fosma-stia.vercel.app"),

  title: {
    default: "UKM FOSMA | STIA YPPT Priatim Tasikmalaya",
    template: "%s | UKM FOSMA STIA YPPT Priatim",
  },
  description:
    "Forum Silaturahmi Mesjid Ar-Rasyid STIA YPPT Priatim Tasikmalaya - Menyeru Kepada Kebajikan",
  keywords: [
    "FOSMA",
    "UKM FOSMA",
    "STIA Tasikmalaya",
    "STIA YPPT Priatim",
    "Mesjid Ar-Rasyid",
    "Organisasi Mahasiswa Tasikmalaya",
  ],
  openGraph: {
    title: "UKM FOSMA | STIA YPPT Priatim Tasikmalaya",
    description:
      "Wadah silaturahmi dan kegiatan keislaman keluarga besar kampus STIA YPPT Priatim Tasikmalaya.",
    url: "https://fosma-stia.vercel.app",
    siteName: "FOSMA STIA YPPT PRIATIM TASIKMALAYA",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/og-image.png", // Taruh file gambar preview di folder /public/og-image.png (ukuran ideal 1200x630 px)
        width: 1200,
        height: 630,
        alt: "UKM FOSMA STIA YPPT Priatim Tasikmalaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "UKM FOSMA STIA YPPT Priatim Tasikmalaya",
    description:
      "Forum Silaturahmi Mesjid Ar-Rasyid STIA YPPT Priatim Tasikmalaya - Menyeru Kepada Kebajikan",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
