import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AR QR Generator — Turn 3D Models into AR Experiences",
    template: "%s | AR QR Generator",
  },
  description:
    "Upload a GLB 3D model and instantly generate a shareable AR experience page with a downloadable QR code. No sign-up required.",
  keywords: [
    "AR viewer",
    "GLB upload",
    "augmented reality",
    "QR code generator",
    "3D model",
    "model viewer",
  ],
  authors: [{ name: "AR QR Generator" }],
  openGraph: {
    type: "website",
    siteName: "AR QR Generator",
    title: "AR QR Generator — Turn 3D Models into AR Experiences",
    description:
      "Upload a GLB file. Get an AR page. Share the QR code. Instantly.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AR QR Generator",
    description: "Upload a GLB file. Get an AR page. Share the QR code. Instantly.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
