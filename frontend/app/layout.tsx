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
            <div className="lt-shell-dropdown"><button type="button">Engineering Tools ⌄</button><div className="lt-shell-menu"><a href="https://steel.linkoteq.com/">Steel Column</a></div></div>
            <a href="https://linkoteq.com/#roadmap">Roadmap</a>
            <div className="lt-shell-dropdown"><button type="button">Knowledge Center ⌄</button><div className="lt-shell-menu wide"><a href="https://linkoteq.com/knowledge/engineering-articles">Engineering Articles</a><a href="https://linkoteq.com/knowledge/ai-structural-engineering">AI in Structural Engineering</a><a href="https://linkoteq.com/knowledge/bim-ifc-guides">BIM & IFC Guides</a><a href="https://linkoteq.com/knowledge/free-downloads">Free Downloads</a><a href="https://linkoteq.com/knowledge/documentation">Documentation</a><a href="https://linkoteq.com/knowledge/white-papers">White Papers</a><a href="https://linkoteq.com/knowledge/tutorials">Tutorials</a><a href="https://linkoteq.com/knowledge/faqs">FAQs</a><a href="https://linkoteq.com/knowledge/case-studies">Case Studies</a><a href="https://linkoteq.com/knowledge/customer-discovery-reports">Customer Discovery Reports</a></div></div>
            <a href="https://linkoteq.com/blog">Blog</a>
            <div className="lt-shell-dropdown"><button type="button">About ⌄</button><div className="lt-shell-menu"><a href="https://linkoteq.com/about">About Linko</a><a href="https://timesheet.linkoteq.com/">Team Timesheet</a></div></div>
            <div className="lt-shell-dropdown"><button type="button">Contact ⌄</button><div className="lt-shell-menu"><a href="https://linkoteq.com/contact">Contact Us</a><a href="https://discovery.linkoteq.com/">Customer Discovery</a><a href="https://linkoteq.com/contact/support">Support</a></div></div>
          </nav>
          <a className="lt-shell-cta" href="/survey">Start Survey</a>
        </header>
        <div className="lt-shell-main">{children}</div>
      </body>
    </html>
  );
}
