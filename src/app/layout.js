import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-family-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "ReportSaathi - AI Medical Report Explainer",
  description: "Understand your medical lab reports in plain, simple, and calm language with your personal health companion.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas-base text-text-offwhite">
        {children}
      </body>
    </html>
  );
}
