import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./linkotech-shell.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LinkoTech | Customer Discovery",
  description: "Customer discovery research for engineering workflows and drawing intelligence.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <header className="lt-shell-header">
          <a className="lt-shell-brand" href="https://linkotech.com/" aria-label="LinkoTech home"><img src="/linkotech-logo.svg" alt="LinkoTech" /></a>
          <nav className="lt-shell-nav" aria-label="Company navigation">
            <a href="https://linkotech.com/">Company</a>
            <a href="https://engineering-frontend-git-agent-react-three-fib-10c6f4-structara.vercel.app/">Steel Column</a>
            <a href="/">Customer Discovery</a>
            <a href="https://linkotech.com/blog">Blog</a>
          </nav>
          <a className="lt-shell-cta" href="/survey">Start survey</a>
        </header>
        <div className="lt-shell-main">{children}</div>
      </body>
    </html>
  );
}
