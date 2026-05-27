import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Lato } from "next/font/google";



export const metadata: Metadata = {
  title: 'ACSAI - Intelligent Digital Solutions for Business Growth',
  description: 'ACSAI delivers innovative digital marketing, web development, AI automation, branding, and business solutions to help businesses grow and succeed in the digital era. Transform your ideas into intelligent solutions with our AI-powered consultancy.',
  keywords: ["digital marketing, web development, AI automation, branding, business solutions, AI consultancy, digital transformation, marketing agency, software development"],
  openGraph: {
    "title": "ACSAI - Intelligent Digital Solutions",
    "description": "ACSAI delivers innovative digital marketing, web development, AI automation, branding, and business solutions for business growth.",
    "url": "https://www.acsai.com",
    "siteName": "ACSAI",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/ai-site-helping-with-software-production_1268-21621.jpg",
        "alt": "ACSAI Digital Solutions"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "ACSAI - Intelligent Digital Solutions",
    "description": "ACSAI delivers innovative digital marketing, web development, AI automation, branding, and business solutions for business growth.",
    "images": [
      "http://img.b2bpic.net/free-photo/ai-site-helping-with-software-production_1268-21621.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${lato.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
