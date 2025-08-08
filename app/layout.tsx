// app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/context/ThemeContext' // 1. Import the provider

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Weather Agent',
  description: 'Pazago Frontend Assignment',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* 2. Wrap your entire application with the ThemeProvider */}
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}