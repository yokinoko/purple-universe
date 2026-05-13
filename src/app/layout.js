import './globals.css'

export const metadata = {
  title: 'For My Love 💜',
  description: 'A little universe made with love'
}

export default function RootLayout({
  children
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
