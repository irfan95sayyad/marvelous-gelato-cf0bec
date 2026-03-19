import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { WhatsAppFloat } from '@/components/WhatsAppButton'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'ModestFlow — Grace in Modesty, Flow in Style' },
      {
        name: 'description',
        content:
          'Discover premium modest fashion at ModestFlow. Shop Abayas, Hijabs, Scarves and Burqas crafted for the modern modest woman.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-white flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <Scripts />
      </body>
    </html>
  )
}
