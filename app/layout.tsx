import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Return Cost Tracker — Calculate True Cost of E-commerce Returns',
  description: 'Track return shipping, restocking, and lost profit costs per product. Built for e-commerce store owners and inventory managers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c497fd5c-f8ff-403b-92ac-1b93c0324b52"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
