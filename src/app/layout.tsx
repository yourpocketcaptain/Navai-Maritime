import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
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
  metadataBase: new URL("https://navaitech.com"),
  title: "NavAI Tech",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        <Script
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-MJQ47SVWET"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-MJQ47SVWET');
            document.addEventListener('click', function(event) {
              const link = event.target.closest('a');
              if (!link) return;
              if (link.protocol === 'mailto:') {
                gtag('event', 'contact_email_click', { page_path: location.pathname });
              } else if (link.hash === '#contacto') {
                gtag('event', 'contact_section_click', { page_path: location.pathname });
              }
            });
          `}
        </Script>
      </body>
    </html>
  );
}
