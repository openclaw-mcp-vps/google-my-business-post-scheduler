import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GMB Post Scheduler — Bulk Google My Business Posting',
  description: 'Schedule and auto-post content to multiple Google My Business locations with local event integration and performance tracking.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c6925b1f-ab50-40ed-8089-1f381c97230c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
