import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "react-hot-toast";



const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bob Smith — Photography",
  description:
    "Professional photography portfolio specializing in weddings, portraits, and fashion photography. Capturing life's most beautiful moments with a cinematic perspective.",
  keywords: [
    "photography",
    "wedding photographer",
    "portrait photographer",
    "fashion photography",
    "professional photographer",
  ],
  openGraph: {
    title: "Bob Smith — Photography",
    description: "Capturing moments that last forever",
    type: "website",
  },
  manifest: "/manifest.json",
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-dark text-light font-body">
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#1a1a1a",
              color: "#f5f5f5",
              border: "1px solid #2a2a2a",
            },
            success: {
              iconTheme: {
                primary: "#c9a84c",
                secondary: "#0a0a0a",
              },
            },
          }}
        />
        <Navbar />
        <main className="flex-1 mt-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
