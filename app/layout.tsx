import type { Metadata } from 'next'
import { Cairo } from 'next/font/google'
import '../styles/globals.css'

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-cairo',
})

export const metadata: Metadata = {
  title: 'FixMyTV - خدمات التلفزيون والأقمار الصناعية',
  description: 'خدمات تركيب ريسيفيرات ودشوش، تصليح شاشات، واشتراكات bein SPORTS',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className={cairo.className}>{children}</body>
    </html>
  )
}

