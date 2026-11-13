import { createElement } from "react";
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
        <script defer src="https://linkoteq.com/design-system/linkoteq-header-v1.js" />
        {createElement("linkoteq-header")}

        <div className="lt-shell-main">{children}</div>
      </body>
    </html>
  );
}
