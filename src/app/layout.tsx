import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "QLOS — Discreción, elegancia y placer",
    template: "%s · QLOS",
  },
  description:
    "Si sabes lo que buscas, estás en el lugar indicado… y si no, te invitamos a descubrirlo.",
  openGraph: {
    type: "website",
    locale: "es_BO",
    url: siteUrl,
    siteName: "QLOS",
    title: "QLOS — Discreción, elegancia y placer",
    description:
      "Catálogo exclusivo. Discreción, elegancia y placer en su forma más sofisticada.",
  },
  twitter: {
    card: "summary_large_image",
    title: "QLOS",
    description:
      "Discreción, elegancia y placer en su forma más sofisticada.",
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
    <html lang="es">
      <body className={`${dmSans.variable} ${cormorant.variable} antialiased`}>
        {children}
        <Toaster
          theme="dark"
          position="top-center"
          toastOptions={{
            style: {
              background: "#141414",
              border: "1px solid rgba(201,162,39,0.25)",
              color: "#f5f2eb",
            },
          }}
        />
      </body>
    </html>
  );
}
