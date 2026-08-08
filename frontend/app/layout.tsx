import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./linkotech-shell.css";
import SurveyPersistenceBridge from "./components/survey-persistence-bridge";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const COMPANY_HOME = "https://www.linkoteq.com/";

export const metadata: Metadata = {
  title: "LinkoTech | Customer Discovery",
  description: "Customer discovery research for engineering workflows and drawing intelligence.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <SurveyPersistenceBridge />
        <header className="lt-shell-header">
          <a className="lt-shell-brand" href={COMPANY_HOME} aria-label="LinkoTech home"><img src="/linkotech-logo.svg" alt="LinkoTech" /></a>
          <nav className="lt-shell-nav" aria-label="Company navigation">
            <a href={COMPANY_HOME}>Home</a>
            <div className="lt-shell-dropdown"><button type="button">Contact ⌄</button><div className="lt-shell-menu"><a href={`${COMPANY_HOME}contact`}>Contact Us</a><a href="https://discovery.linkoteq.com/">Customer Discovery</a><a href={`${COMPANY_HOME}contact/support`}>Support</a></div></div>
            <div className="lt-shell-dropdown"><button type="button">About ⌄</button><div className="lt-shell-menu"><a href={`${COMPANY_HOME}about`}>About Linko</a><a href="https://timesheet.linkoteq.com/">Team Timesheet</a></div></div>
            <a href={`${COMPANY_HOME}pricing`}>Pricing</a>
            <div className="lt-shell-dropdown"><button type="button">Calculators ⌄</button><div className="lt-shell-menu"><a href="https://steel.linkoteq.com/">Steel Verification</a></div></div>
          </nav>
          <div className="lt-shell-dropdown lt-shell-signin"><button type="button" className="lt-shell-cta">Sign In ⌄</button><div className="lt-shell-menu"><a href="https://timesheet.linkoteq.com/">Employee Login</a><a href={`${COMPANY_HOME}customer-login`}>Customer Login</a></div></div>
        </header>
        <div className="lt-shell-main">{children}</div>
      </body>
    </html>
  );
}
