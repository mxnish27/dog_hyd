import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dog Puppies for Sale in Hyderabad | Premium Ethical Breeding",
  description:
    "Find healthy, vaccinated, and certified puppies in Hyderabad. Trusted by 100+ families. Golden Retriever, Labrador, German Shepherd & more breeds available. 4.8★ Google Rating.",
  keywords: [
    "Dog Puppies for Sale in Hyderabad",
    "Puppies for Sale Hyderabad",
    "Golden Retriever Hyderabad",
    "Labrador Puppies Hyderabad",
    "German Shepherd Puppies Hyderabad",
    "Buy Puppies Hyderabad",
    "Ethical Dog Breeder Hyderabad",
    "Vaccinated Puppies Hyderabad",
  ],
  openGraph: {
    title: "Dog Puppies for Sale in Hyderabad | Premium Ethical Breeding",
    description:
      "Find healthy, vaccinated, and certified puppies in Hyderabad. Trusted by 100+ families.",
    type: "website",
    locale: "en_IN",
    siteName: "Dog Puppies for Sale Hyderabad",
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
    <html lang="en" className="scroll-smooth">
      <body
        className={`${poppins.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
