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
  title: "Bhagwan Singh | Assistant Manager – Digital & Performance Marketing",
  description:
    "Performance marketing specialist with 2.5+ years of agency experience managing ₹80L–₹1.3Cr in monthly ad spend across global luxury hospitality, D2C e-commerce, consumer apps, and high-intent lead generation brands.",
  openGraph: {
    title: "Bhagwan Singh | Digital & Performance Marketing Portfolio",
    description:
      "Brand portfolio, paid media platforms, attribution stack, and agency leadership experience in Gurugram, India.",
    type: "website",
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
