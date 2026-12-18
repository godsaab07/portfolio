import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://godsaab.com"),
  title: "Bhagwan Singh | Assistant Manager – Digital & Performance Marketing",
  description:
    "Assistant Manager – Digital & Performance Marketing managing ₹80L–₹1.3Cr monthly ad spend across Google, Meta, TikTok & ChatGPT Ads.",
  openGraph: {
    title: "Bhagwan Singh — Performance Marketing Portfolio",
    description:
      "Assistant Manager – Digital & Performance Marketing managing ₹80L–₹1.3Cr monthly ad spend across Google, Meta, TikTok & ChatGPT Ads.",
    url: "https://godsaab.com",
    siteName: "Bhagwan Singh",
    type: "website",
    images: [
      {
        url: "/images/bhagwan-singh.jpg",
        width: 800,
        height: 768,
        alt: "Bhagwan Singh — Performance Marketing Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhagwan Singh — Performance Marketing Portfolio",
    description:
      "Assistant Manager – Digital & Performance Marketing managing ₹80L–₹1.3Cr monthly ad spend across Google, Meta, TikTok & ChatGPT Ads.",
    images: ["/images/bhagwan-singh.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#0B0F19] font-sans text-[#F9FAFB] selection:bg-[#10B981]/30 selection:text-[#F9FAFB]">
        {children}
      </body>
    </html>
  );
}
