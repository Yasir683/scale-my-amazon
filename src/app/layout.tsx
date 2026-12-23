
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import WhatsAppButton from "@/components/WhatsAppButton";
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
  title: "Yasir Aslam | Amazon PL Expert",

  description:
    "Official portfolio of Yasir Aslam, Amazon Private Label Expert specializing in product research, sourcing, listing optimization, PPC management, and Amazon account management.",

  applicationName: "Yasir Aslam Portfolio",

  authors: [{ name: "Yasir Aslam" }],

  creator: "Yasir Aslam",

  keywords: [
    "Yasir Aslam",
    "Amazon PL Expert",
    "Amazon Private Label Expert",
    "Amazon FBA Expert",
    "Amazon Freelancer",
    "Amazon Consultant",
    "Amazon PPC Management",
    "Amazon Product Research",
    "Amazon Listing Optimization",
    "Amazon Account Management",
  ],

  openGraph: {
    title: "Yasir Aslam | Amazon PL Expert",
    description:
      "Explore Yasir Aslam's professional portfolio, Amazon Private Label services, expertise, and success stories.",
    type: "website",
    url: "https://yasir-aslam-portfolio.vercel.app/",
    siteName: "Yasir Aslam Portfolio",
  },

  twitter: {
    card: "summary",
    title: "Yasir Aslam | Amazon PL Expert",
    description:
      "Amazon Private Label Expert and Professional Freelancer.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}

        {/* Global Floating WhatsApp Button */}
        <WhatsAppButton />
      </body>
    </html>
  );
}
