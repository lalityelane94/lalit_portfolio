import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Lalit Yelane — Portfolio',
  description: 'MCA Student & Frontend Developer',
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