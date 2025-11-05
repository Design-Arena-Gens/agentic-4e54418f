import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DHA Panic Button Dashboard',
  description: 'Emergency alert system for DHA web portal',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
