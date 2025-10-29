import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Ultimate Guide - Master Your Skills',
  description: 'Transform your life with our comprehensive ebook. Proven strategies and actionable insights.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
