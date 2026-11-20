import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Brilliant Benius - AI Prompt Generator",
  description: "Generate expert-level prompts for ChatGPT, Gemini, and more with AI prompt engineering strategies.",
  generator: "v0.app",
}

export const viewport = {
  themeColor: "#1e3a8a",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
