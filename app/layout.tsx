import "@/styles/globals.css"
import { Inter, JetBrains_Mono } from "next/font/google"
import type React from "react"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <title>DevHub - Developer Resources & Tools</title>
        <meta name="description" content="Discover free themes, extensions, fonts, icons and more for developers" />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}

export const metadata = {
      generator: 'v0.app'
    };
