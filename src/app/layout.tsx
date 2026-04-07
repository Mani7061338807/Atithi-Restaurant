import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Atithi Family Restaurant | Premium Dining Experience",
  description: "Experience the finest authentic cuisine at Atithi Family Restaurant. Order online for a premium dining experience at home.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background-dark text-foreground">
        <Toaster position="bottom-right" toastOptions={{
          style: {
            background: '#121212',
            color: '#F5F5F5',
            border: '1px solid rgba(212, 175, 55, 0.2)',
          }
        }} />
        {children}
      </body>
    </html>
  );
}
