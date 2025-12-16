import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'FixMyTV Now - خدمات التلفزيون والأقمار الصناعية',
  description: 'خدمات تركيب ريسيفيرات ودشوش، تصليح شاشات، واشتراكات BN Sport',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  )
}

