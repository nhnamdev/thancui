import type { Metadata, Viewport } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "THALOCA | Vietnam Charcoal Manufacturer, Exporter, EOM supplier",
  description: "THALOCA ( VINACHARCOAL trademark) is a Vietnam charcoal supplier specializing in manufacturing and exporting all charcoal categories: Wood Charcoal, Sawdust Briquette Charcoal, White Charcoal (Binchotan), and Coconut Charcoal Briquettes, offering OEM and supply solutions for global customers.",
  keywords: "Vietnam charcoal supplier, Vietnam charcoal manufacturer, Vietnam charcoal exporter, charcoal manufacturer Vietnam, charcoal exporter Vietnam, BBQ charcoal supplier, hardwood charcoal, wood charcoal, black charcoal, lump charcoal, stick charcoal, mangrove charcoal, longan charcoal, lychee charcoal, fruit wood charcoal, citrus charcoal, eucalyptus charcoal, sawdust briquette charcoal, sawdust charcoal supplier, coconut charcoal briquettes, coconut shell charcoal briquettes, shisha charcoal, hookah charcoal, white charcoal, binchotan charcoal, maitiew white charcoal, OEM charcoal supplier, private label charcoal, charcoal packaging, charcoal factory Vietnam, sustainable charcoal supplier",
  icons: {
    icon: "/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/favicon.png",
    shortcut: "/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/favicon.png",
  },
  openGraph: {
    type: "website",
    title: "THALOCA | Vietnam Charcoal Manufacturer, Exporter, EOM supplier",
    description: "THALOCA ( VINACHARCOAL trademark) is a Vietnam charcoal supplier specializing in manufacturing and exporting all charcoal categories: Wood Charcoal, Sawdust Briquette Charcoal, White Charcoal (Binchotan), and Coconut Charcoal Briquettes, offering OEM and supply solutions for global customers.",
    url: "https://charcoal.vn",
    images: [
      {
        url: "/sites/charcoalvn-e11a14c3/root-fb3f4e2c/images/slide-03.png",
      }
    ],
    siteName: "THALOCA",
    locale: "vi_VN",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${raleway.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
