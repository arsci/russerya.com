import '../globals.css'
import type { Metadata } from 'next'
import { pageMetadata } from '@/utils/seo'
import { Inter } from 'next/font/google'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { Analytics } from '../../components/VercelAnalytics'
import { ThemeProvider } from "../../components/ThemeProvider";
import { GoogleTagManager } from '@next/third-parties/google'

const inter = Inter({ subsets: ['latin'] })
const GTMID = process.env.NEXT_PUBLIC_GTMID ?? ''

export const metadata: Metadata = pageMetadata({
  title: 'Blog — Ryan Russell',
  description:
    'Writing on AWS, Terraform, DevOps and infrastructure, plus van build and home project logs.',
  path: '/blog',
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
      <html lang="en" suppressHydrationWarning>
        <body className={`${inter.className} bg-slate-100 dark:bg-gray-800`}>
        {GTMID && <GoogleTagManager gtmId={GTMID} />}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
        {process.env.VERCEL && <Analytics />}
        </body>
      </html>
  )
}