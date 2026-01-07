import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "DecideForMe | AI-Powered Action Planner",
  description: "Turn unstructured instructions into an opinionated, decision-ready action plan. Reduce cognitive load and stop thinking, start doing.",
  keywords: ["AI productivity", "action plan generator", "decision making AI", "task management", "hackathon project"],
  authors: [{ name: "DecideForMe Team" }],
  openGraph: {
    title: "DecideForMe | AI-Powered Action Planner",
    description: "Turn unstructured instructions into an opinionated, decision-ready action plan.",
    url: "https://decideforme.app",
    siteName: "DecideForMe",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DecideForMe | AI-Powered Action Planner",
    description: "Turn unstructured instructions into an opinionated, decision-ready action plan.",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "DecideForMe",
              "operatingSystem": "Web",
              "applicationCategory": "Productivity",
              "description": "AI-powered action planner that turns unstructured text into decision-ready plans.",
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              }
            }),
          }}
        />
      </head>
      <body className={`${outfit.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
