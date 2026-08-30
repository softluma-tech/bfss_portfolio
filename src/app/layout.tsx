import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from "@/constants/site";
import { CustomCursor } from "@/components/ui/custom-cursor";
import "./globals.css";

// Premium Typography setup
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

// Viewport configuration with luxury theme background color
export const viewport: Viewport = {
  themeColor: "#050506",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// Rich SEO Metadata
export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} — Professional Binary Trading Education & Mentorship`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Professional Binary Trading Education & Mentorship`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Professional Binary Trading Education & Mentorship`,
    description: SITE_DESCRIPTION,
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
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: SITE_NAME,
              url: SITE_URL,
              description: SITE_DESCRIPTION,
              sameAs: [
                "https://t.me/BFSS Tamil",
                "https://youtube.com/@BFSS Tamil",
                "https://instagram.com/BFSS Tamil",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary font-body">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
