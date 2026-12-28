import type { Metadata } from "next"
import {
  Funnel_Sans,
  Noto_Sans_Tamil,
  Plus_Jakarta_Sans,
} from "next/font/google"

import { cn } from "@/lib/utils"
import "./globals.css"

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
})

const funnelSans = Funnel_Sans({
  subsets: ["latin"],
  variable: "--font-funnel-sans",
  display: "swap",
})

const notoSansTamil = Noto_Sans_Tamil({
  subsets: ["tamil", "latin"],
  variable: "--font-tamil",
  display: "swap",
})

export const metadata: Metadata = {
  title:
    "SKR Classic | Veld Grape Chutney (பிரண்டை தொக்கு) · Demo Project",
  description:
    "Educational demo project, no real orders. Handcrafted in Chidambaram with tender Veld Grape stems (பிரண்டை), pure cold-pressed gingelly oil, and heirloom spices. Zero artificial preservatives. ",
  keywords: [
    "SKR Classic",
    "Veld Grape Chutney",
    "Pirandai Thokku",
    "பிரண்டை தொக்கு",
    "Chidambaram Pickle",
    "Homemade South Indian Thokku",
    "Mango Pickle",
    "Garlic Pickle",
    "Tomato Thokku",
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "scroll-smooth antialiased",
        plusJakartaSans.variable,
        funnelSans.variable,
        notoSansTamil.variable
      )}
    >
      <body className="min-h-screen bg-[#fbf6ee] font-sans text-[#1c100b]">
        {children}
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 bg-[#fde68a] px-3 py-1.5 text-center text-xs font-bold text-[#1c100b]">
          Demo project for education only - no real orders
        </div>
      </body>
    </html>
  )
}
