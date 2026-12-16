import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  themeColor: "#0d0d0d",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL("https://www.mergechess.org"),
  title: {
    default: "Merge Chess - Merge & Split Pieces Online Game",
    template: "%s | Merge Chess",
  },
  description:
    "Play Merge Chess online! An innovative chess variant where you can merge pieces (Rook+Bishop, Knight+Rook) and split them tactically. Features AI engine & real-time P2P multiplayer.",
  keywords: [
    "merge chess",
    "merge chess game",
    "combine chess",
    "combine chess game",
    "chess combine pieces",
    "merge chess pieces",
    "split chess pieces",
    "chess variant",
    "hybrid chess",
    "fairy chess",
    "online chess game",
    "multiplayer chess",
    "AI chess engine",
    "free chess online",
    "p2p chess",
    "WebRTC chess",
    "strategy game",
  ],
  authors: [{ name: "Merge Chess" }],
  creator: "Merge Chess",
  publisher: "Merge Chess",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  manifest: "/manifest.json",
  alternates: {
    canonical: "https://www.mergechess.org/",
  },
  openGraph: {
    title: "Merge Chess – Merge & Split Pieces Game",
    description:
      "Play an innovative chess variant where you merge and split pieces! Features AI difficulty levels and real-time peer-to-peer multiplayer.",
    type: "website",
    url: "https://www.mergechess.org/",
    siteName: "Merge Chess",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Merge Chess – Merge & Split Pieces Game",
    description: "Innovative chess variant with piece merging, AI engine & P2P multiplayer.",
  },
};

export default function RootLayout({ children }) {
  // Only the public Web Analytics site token belongs in the browser.
  const analyticsToken = process.env.CLOUDFLARE_WEB_ANALYTICS_TOKEN;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Merge Chess",
        url: "https://www.mergechess.org/",
        description:
          "Innovative chess variant where you can merge and split pieces. Play against AI or real players online.",
        inLanguage: "en",
        publisher: {
          "@type": "Organization",
          name: "Merge Chess",
        },
      },
      {
        "@type": "SoftwareApplication",
        name: "Merge Chess",
        applicationCategory: "GameApplication",
        operatingSystem: "Any",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        description:
          "Play Merge Chess online! Merge pieces like Rook+Bishop or Knight+Rook and split them for tactical advantage. Features AI engine and real-time P2P multiplayer.",
      },
    ],
  };

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SpeedInsights />
        {children}
        {process.env.VERCEL_ENV === "production" && analyticsToken && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: analyticsToken })}
          />
        )}
      </body>
    </html>
  );
}
