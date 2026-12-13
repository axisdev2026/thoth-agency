import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "THOTH — BUILD • AUTOMATE • SCALE",
  description: "Convertimos tu operación en un sistema que corre solo.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning className={cn("font-sans", inter.variable)}>
      <body className="min-h-screen antialiased bg-[#0A0A0C] text-[#FFFFFF]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
