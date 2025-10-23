import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { getPractitionerData } from "@/lib/getPractitionerData";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const data = await getPractitionerData();
  
  // Use fallback URL if website is a placeholder
  const baseURL = data.contact.website && !data.contact.website.includes('{{') 
    ? data.contact.website 
    : 'http://localhost:3000';
  
  return {
    metadataBase: new URL(baseURL),
    title: {
      default: data.seo?.title || `${data.title} | ${data.name}`,
      template: `%s | ${data.name}`
    },
    description: data.seo?.description || data.tagline || data.bio,
    keywords: data.seo?.keywords || [],
    authors: [{ name: data.name }],
    creator: data.name,
    publisher: data.name,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: data.seo?.title || `${data.title} | ${data.name}`,
      description: data.seo?.description || data.tagline || data.bio,
      url: baseURL,
      siteName: data.name,
      images: data.logoImage ? [
        {
          url: data.logoImage,
          width: 200,
          height: 200,
          alt: `${data.name} Logo`,
        },
      ] : [],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: data.seo?.title || `${data.title} | ${data.name}`,
      description: data.seo?.description || data.tagline || data.bio,
      images: data.logoImage ? [data.logoImage] : [],
    },
    icons: {
      icon: data.logoImage || "/favicon.ico",
      shortcut: data.logoImage || "/favicon.ico",
      apple: data.logoImage || "/favicon.ico",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}

