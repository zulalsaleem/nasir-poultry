import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import ErrorHandler from '@/components/ErrorHandler'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Nasir poultry Group of Company - Premium Poultry Export & Farming',
  description: 'Leading poultry farm and exporter specializing in quality broiler chickens, layer hens, and poultry products. Exporting worldwide with certified facilities.',
  keywords: 'poultry export, broiler chickens, layer hens, poultry farm, halal certified, international export',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <ErrorHandler />
        {children}
      </body>
    </html>
  )
}
