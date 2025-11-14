import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Generator Reklam - Meble Ogrodowe',
  description: 'Inteligentny agent do tworzenia reklam internetowych dla stolarki mebli ogrodowych',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  )
}
