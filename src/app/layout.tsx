import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CanvasTools } from "@/components/canvas-tools";
import { Footer } from "@/components/footer";
import { SpaceSwipe } from "@/components/spaces";
import { TeamCursors } from "@/components/team-cursors";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Faiz Marzuki — Software engineer, full stack & finance",
  description:
    "Faiz Marzuki is a software engineer in Malaysia with an eye for the full stack, now going deeper into the financial domain.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="relative overflow-x-clip">
            {children}
            <Footer />
          </div>
          <TeamCursors />
          <CanvasTools />
          <SpaceSwipe />
        </ThemeProvider>
      </body>
    </html>
  );
}
