import "./globals.css";
import { Inter } from "next/font/google";
import type { Metadata } from "next";
import clsx from "clsx";
import { ReactNode } from "react";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title:
    "Cloud Formation & Solar Radiation Research | Atmospheric Insights",
  description:
    "Evidence-based research on how clouds form and influence the solar radiation that reaches Earth's surface, with data visuals and key findings."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={clsx(inter.variable, "bg-sand")}>
      <body className="font-sans min-h-screen bg-gradient-to-b from-white via-sand to-white text-dusk">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(119,190,225,0.35)_0%,_transparent_60%)]" />
        <main className="mx-auto max-w-6xl px-6 pb-24 pt-12">{children}</main>
        <footer className="mx-auto max-w-6xl px-6 pb-12 text-sm text-dusk/70">
          <p>
            Built to synthesize peer-reviewed literature, satellite records,
            and observational data on cloud-mediated solar forcing.
          </p>
        </footer>
      </body>
    </html>
  );
}
