import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/lib/context";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "ExamSurfer — Calm mind, high marks.",
  description: "Comprehensive financial study portal for entry and intermediate certification levels",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${openSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F9FAFB]">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
