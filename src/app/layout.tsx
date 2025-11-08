import type { Metadata } from "next";
import { Geist, Geist_Mono, Amiri } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Dar al-Haqq — The Fortress of Truth",
  description:
    "Dar al-Haqq is a community founded upon Qur'an, Sunnah, and the understanding of the righteous predecessors. Open to all who seek knowledge and truth.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${amiri.variable} antialiased bg-gradient-to-b from-[#0a0f0d] via-[#0e1412] to-[#0a0f0d] text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
