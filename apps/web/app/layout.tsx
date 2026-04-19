import { Geist, Geist_Mono, Lora } from "next/font/google"

import "@workspace/ui/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@workspace/ui/lib/utils"
import NavBar from "components/navbar"
import type { Metadata } from "next"

const lora = Lora({ subsets: ["latin"], variable: "--font-serif" })

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Mahlogic Hub — Open Source GitHub Alternative",
  description:
    "Mahlogic Hub is a next-generation open source Git platform, actively being built. Follow development and get involved early.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontSans.variable,
        fontMono.variable,
        "font-serif",
        lora.variable
      )}
    >
      <body>
        <ThemeProvider>
          <NavBar title="MahLogic Hub" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
