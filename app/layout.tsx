import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Retina Care Rentals | Face-Down Recovery Equipment",
    template: "%s | Retina Care Rentals",
  },
  description:
    "Professional-grade face-down recovery equipment for retina surgery patients. Comfort, care, and correct healing—right at home serving Toronto & GTA.",
  keywords: [
    "Retina surgery recovery",
    "face-down equipment rental",
    "vitrectomy recovery",
    "macular hole surgery recovery",
    "face-down chairs",
    "face-down beds",
    "Toronto",
    "GTA",
  ],
  authors: [{ name: "Retina Care Rentals" }],
  creator: "Retina Care Rentals",
  publisher: "Retina Care Rentals",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://retinacarerentals.ca",
    siteName: "Retina Care Rentals",
    title: "Retina Care Rentals | Face-Down Recovery Equipment",
    description:
      "Professional-grade face-down recovery equipment for retina surgery patients. Serving Toronto & GTA.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Retina Care Rentals | Face-Down Recovery Equipment",
    description:
      "Professional-grade face-down recovery equipment for retina surgery patients.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} antialiased`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
