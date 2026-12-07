import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: "Harshith Annabathula",
  description: "Panther Creek High School 28'",
  openGraph: {
    title: "Harshith Annabathula",
    description: "Panther Creek High School 28'",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Harshith Annabathula",
    description: "Panther Creek High School 28'",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${sourceSerif.variable} bg-background text-foreground antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
