
import "./globals.css";

export const metadata = {
  title: "Henmat International School | Passion Drives Greatness",
  description:
    "Henmat International School is committed to providing high-quality, inclusive and child-centred education, promoting academic excellence, discipline, integrity, innovation and lifelong learning.",

  manifest: "/manifest.webmanifest",

  icons: {
    icon: [
      {
        url: "/icons/henmat-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/icons/henmat-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    shortcut: "/icons/henmat-192x192.png",
    apple: "/icons/henmat-512x512.png",
  },

  keywords: [
    "Henmat International School",
    "Henmat International School Sierra Leone",
    "Schools in Sierra Leone",
    "Best Schools in Freetown",
    "Quality Education Sierra Leone",
    "Primary and Secondary Education Sierra Leone",
    "Academic Excellence",
    "Child-Centred Education",
    "BECE School Sierra Leone",
    "WASSCE School Sierra Leone",
    "School Portal Sierra Leone",
    "Passion Drives Greatness",
  ],

  authors: [{ name: "Henmat International School" }],
  creator: "Henmat International School",
  publisher: "Henmat International School",

  applicationName: "Henmat International School Portal",
  classification: "Educational Institution",

  robots: {
    index: true,
    follow: true,
  },

  referrer: "strict-origin-when-cross-origin",

  metadataBase: new URL("https://www.henmat.edu.sl"),

  alternates: {
    canonical: "https://www.henmat.edu.sl",
  },

  openGraph: {
    title: "Henmat International School | Passion Drives Greatness",
    description:
      "Discover Henmat International School, where academic excellence, discipline, integrity, innovation and child-centred education shape responsible and globally competitive learners.",
    url: "https://www.henmat.edu.sl",
    siteName: "Henmat International School",
    type: "website",
    locale: "en_SL",
    images: [
      {
        url: "/images/henmat-logo.png",
        width: 1200,
        height: 630,
        alt: "Henmat International School Logo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Henmat International School | Sierra Leone",
    description:
      "Passion Drives Greatness. Providing quality, inclusive and child-centred education.",
    images: ["/images/henmat-logo.png"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171F9B",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
