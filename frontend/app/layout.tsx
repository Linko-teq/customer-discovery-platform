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
          <a className="lt-shell-brand" href="https://linkoteq.com/" aria-label="LinkoTech home"><img src="/linkotech-logo.svg" alt="LinkoTech" /></a>
          <nav className="lt-shell-nav" aria-label="Company navigation">
            <a href="https://linkoteq.com/">Home</a>
            <a href="https://linkoteq.com/#platform">AI Platform</a>
            <a href="https://linkoteq.com/#vision">Roadmap</a>
            <a href="https://linkoteq.com/knowledge/documentation">Knowledge Center</a>
            <a href="https://linkoteq.com/blog">Blog</a>
            <div className="lt-shell-dropdown"><button type="button">Calculators ⌄</button><div className="lt-shell-menu"><a href="https://steel.linkoteq.com/">Steel Verification</a></div></div>
            <div className="lt-shell-dropdown"><button type="button">About ⌄</button><div className="lt-shell-menu"><a href="https://linkoteq.com/about">About Linko</a><a href="https://timesheet.linkoteq.com/">Team Timesheet</a></div></div>
            <div className="lt-shell-dropdown"><button type="button">Contact ⌄</button><div className="lt-shell-menu"><a href="https://linkoteq.com/contact">Contact Us</a><a href="https://discovery.linkoteq.com/">Customer Discovery</a><a href="https://linkoteq.com/contact/support">Support</a></div></div>
            <a href="https://linkoteq.com/pricing">Pricing</a>
          </nav>
          <div className="lt-shell-dropdown"><button type="button" className="lt-shell-cta">Sign In ⌄</button><div className="lt-shell-menu"><a href="https://timesheet.linkoteq.com/">Employee Login</a><a href="https://linkoteq.com/customer-login">Customer Login</a></div></div>
        </header>
        <div className="lt-shell-main">{children}</div>
      </body>
    </html>
  );
}
