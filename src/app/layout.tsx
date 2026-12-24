import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond } from "next/font/google";
import { invitationData } from "@/types/invitation";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const { groom, bride } = invitationData;

export const metadata: Metadata = {
  title: `${groom} & ${bride} - Wedding Invitation`,
  description: `Together with their families, ${groom} and ${bride} joyfully invite you to celebrate their wedding.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cinzel.variable} ${cormorant.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}