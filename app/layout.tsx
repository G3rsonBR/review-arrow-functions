import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Review: Arrow Functions | Exercícios Interativos",
  description: "30 exercícios interativos sobre Arrow Functions em JavaScript",
  keywords: ["arrow functions", "javascript", "exercícios", "programação", "ES6"],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Review: Arrow Functions",
    description: "30 exercícios interativos sobre Arrow Functions em JavaScript",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem("theme");if(!t||t!=="dark"&&t!=="light")t="dark";document.documentElement.className+=" "+t}catch(e){}})()`
        }} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
