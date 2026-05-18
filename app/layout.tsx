import type { Metadata } from "next";
import { Lateef } from "next/font/google";
import "./globals.css";

const lateef = Lateef({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "دعوة الفرح",
  description: "Wedding Invitation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={lateef.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}