import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'KK Cinemas - Book Your Movie Tickets',
  description: 'Book tickets for the latest movies at KK Cinemas',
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

