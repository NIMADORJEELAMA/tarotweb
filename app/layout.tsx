import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import Script from "next/script";
import { Toaster } from "react-hot-toast";

import "./globals.css";
import Providers from "./providers";
import { SocketProvider } from "@/components/providers/SocketProvider";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "WeCall",
  description: "Advanced Reply & Earn",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#cfe3ff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} font-sans antialiased`}>
        <Providers>
          <SocketProvider>{children}</SocketProvider>
        </Providers>

        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{ duration: 4000 }}
        />

        <Script
          src="https://cdn.jsdelivr.net/npm/qz-tray@2.2.5/qz-tray.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
