import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";

export const metadata: Metadata = {
  title: "Grill District | Burgers That Hit Different",
  description:
    "Premium gourmet burgers, loaded fries, craft shakes. Smoky grills. Loaded flavors. Late-night cravings solved. Order online for fast delivery.",
  keywords: ["gourmet burgers", "grill district", "loaded fries", "craft shakes", "food delivery", "premium burgers"],
  openGraph: {
    title: "Grill District | Burgers That Hit Different",
    description: "Premium gourmet burgers, loaded fries, craft shakes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head />
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
