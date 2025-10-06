import type React from "react"
import "./globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata = {
  title: "MetaMind - Self-Evolving AI",
  description: "A self-modifying LLM ecosystem that improves continuously",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="font-sans">
        <ThemeProvider defaultTheme="light" storageKey="metamind-theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
