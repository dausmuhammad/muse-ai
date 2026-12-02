import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata = {
  title: "Antrian Tugas - Dashboard Contoh",
  description: "Contoh dashboard Next.js, Tailwind CSS, dan shadcn/ui (Radix). Data contoh, bukan data nyata.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={cn("font-sans", geist.variable)}>
      <body>{children}</body>
    </html>
  );
}
