import type { Metadata, Viewport } from "next"
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { MotionConfig } from "framer-motion"
import { InquiryProvider } from "@/components/inquiry-provider"
import { SiteHeader } from "@/components/site-header"
import { CtaBand, SiteFooter } from "@/components/site-footer"
import "./globals.css"

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" })
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" })

export const metadata: Metadata = {
  title: {
    default: "Theolith Functional Materials | Ca/Zn Stabilizers & C-PVC",
    template: "%s | Theolith Functional Materials",
  },
  description:
    "Nanjing manufacturer of heavy-metal-free Ca/Zn stabilizers, C-PVC and U-PVC compounds and granules, and TL-series lubricants with joint pilot extrusion lab.",
  applicationName: "Theolith Functional Materials",
  authors: [{ name: "Theolith Functional Materials (Jiangsu) Co., Ltd." }],
  keywords: [
    "Ca/Zn stabilizer",
    "C-PVC compound",
    "U-PVC granules",
    "PVC lubricant",
    "heavy-metal-free",
    "Nanjing",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "256x256" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    siteName: "Theolith Functional Materials (Jiangsu) Co., Ltd.",
    title: "Theolith Functional Materials | Ca/Zn Stabilizers & C-PVC",
    description:
      "Heavy-metal-free Ca/Zn stabilizers, C-PVC and U-PVC compounds & granules, and TL-series lubricants engineered around your extruder line.",
    images: ["/images/hero/slide-1.jpg"],
  },
}

export const viewport: Viewport = {
  themeColor: "#0B3D82",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable} bg-background`}>
      <body className="font-sans antialiased">
        <MotionConfig reducedMotion="user">
          <InquiryProvider>
            <SiteHeader />
            <main>{children}</main>
            <CtaBand />
            <SiteFooter />
          </InquiryProvider>
        </MotionConfig>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
