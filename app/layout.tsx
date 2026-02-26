import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Gaurav Mishra | Full-Stack Developer & AI/ML Specialist',
  description: 'Full-Stack Developer and AI/ML specialist with expertise in MERN stack, iOS development, and deep learning. Building innovative solutions.',
  keywords: ['Gaurav Mishra', 'Full-Stack Developer', 'AI/ML', 'iOS Developer', 'MERN Stack', 'React', 'Next.js', 'Python'],
  authors: [{ name: 'Gaurav Mishra' }],
  openGraph: {
    title: 'Gaurav Mishra | Full-Stack Developer',
    description: 'Full-Stack Developer and AI/ML specialist building innovative solutions',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
