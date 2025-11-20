import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Snacklist - Your Blinkit Wishlist",
  description: "Create and share wishlists of your favorite snacks from Blinkit",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50">
        <nav className="bg-yellow-500 text-white shadow-lg">
          <div className="container mx-auto px-4 py-4">
            <h1 className="text-3xl font-bold">🍿 Snacklist</h1>
            <p className="text-yellow-100 text-sm">Your Blinkit Wishlist App</p>
          </div>
        </nav>
        <main className="container mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
