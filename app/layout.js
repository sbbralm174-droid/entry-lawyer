import './globals.css'

export const metadata = {
  title: 'Retro Windows 95 Portfolio',
  description: 'A nostalgic portfolio experience',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}