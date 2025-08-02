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
  title: "STIC - Student Tech Innovation Club | MBM University",
  description: "Student Tech Innovation Club (STIC) at MBM University - Fostering innovation, technology, and entrepreneurship among students. Join us to explore cutting-edge technologies, participate in hackathons, and build the future.",
  keywords: "STIC, Student Tech Innovation Club, MBM University, technology, innovation, programming, hackathons, coding, tech community, student club",
  authors: [{ name: "STIC - Student Tech Innovation Club" }],
  creator: "STIC - Student Tech Innovation Club",
  publisher: "MBM University",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://stic.mbm.ac.in",
    siteName: "STIC - Student Tech Innovation Club",
    title: "STIC - Student Tech Innovation Club | MBM University",
    description: "Student Tech Innovation Club (STIC) at MBM University - Fostering innovation, technology, and entrepreneurship among students.",
    images: [
      {
        url: "/stic-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "STIC - Student Tech Innovation Club",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "STIC - Student Tech Innovation Club | MBM University",
    description: "Student Tech Innovation Club (STIC) at MBM University - Fostering innovation, technology, and entrepreneurship among students.",
    images: ["/stic-twitter-image.jpg"],
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
