import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ThemeProvider from '@/components/theme/ThemeProvider'
import { Analytics } from '@/components/analytics/Analytics'
import SchemaMarkup from '@/components/seo/SchemaMarkup'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata = {
  title: 'Johnathan Carter Law | Expert Legal Representation',
  description: 'Experienced lawyer providing expert legal services in criminal law, family law, civil litigation, and more. Free initial consultation.',
  keywords: 'lawyer, attorney, legal services, criminal law, family law, litigation',
  authors: [{ name: 'Johnathan Carter' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://carterlaw.com',
    title: 'Johnathan Carter Law | Expert Legal Representation',
    description: 'Experienced lawyer providing expert legal services',
    siteName: 'Carter Law',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <SchemaMarkup />
      </head>
      <body className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
        <ThemeProvider>
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}