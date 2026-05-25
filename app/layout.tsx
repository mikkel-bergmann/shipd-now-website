import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeBootstrap } from "@/components/theme-bootstrap";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Backdrop } from "@/components/backdrop";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://shipd.now",
  ),
  title: "shipd - the spec-driven command center for engineering orgs",
  description:
    "shipd turns the specs your engineers already write into a live org-health dashboard, so nobody has to type status updates.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeBootstrap />
      </head>
      <body
        className={`${spaceGrotesk.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider>
          <Header />
          <main className="relative z-10 flex w-full flex-1 flex-col">
            {children}
          </main>
          <Footer />
          <Backdrop />
        </ThemeProvider>
      </body>
    </html>
  );
}
