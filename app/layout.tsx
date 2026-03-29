import type { Metadata } from 'next'
import { Inter, Noto_Sans_SC } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const notoSansSC = Noto_Sans_SC({ 
  subsets: ['latin'],
  variable: '--font-noto-sans-sc',
})

export const metadata: Metadata = {
  title: '住房租金扣除通关游戏 - Tax Platform',
  description: '一个教育性的HTML游戏，帮助用户学习住房租金扣除政策',
  keywords: ['税收', '住房租金扣除', '游戏', '学习', '个人所得税', '中国税收'],
  authors: [{ name: '李玉辉' }],
  creator: '李玉辉',
  publisher: 'Tax Platform',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://tax-platform.vercel.app',
    title: '住房租金扣除通关游戏',
    description: '通过游戏化方式学习住房租金扣除政策',
    siteName: 'Tax Platform',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: '住房租金扣除通关游戏',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '住房租金扣除通关游戏',
    description: '通过游戏化方式学习住房租金扣除政策',
    images: ['/og-image.png'],
    creator: '@tdrh698-bit',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'google-site-verification-code',
    yandex: 'yandex-verification-code',
    yahoo: 'yahoo-verification-code',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN" className={`${inter.variable} ${notoSansSC.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="flex min-h-screen">
          <Sidebar />
          <div className="flex-1 flex flex-col">
            <Header />
            <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
              <div className="max-w-7xl mx-auto w-full">
                {children}
              </div>
            </main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  )
}