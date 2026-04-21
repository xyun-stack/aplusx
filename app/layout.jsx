import { Layout } from '@/components/dom/Layout'
import '@/global.css'

export const metadata = {
  title: 'A+X — Technical Index',
  description: 'A+X Inc. Seoul-based holding company engineering precision gaming hardware.',
  icons: { icon: '/logo.avif' },
}

export default function RootLayout({ children }) {
  return (
    <html lang='ko' className='antialiased'>
      <head />
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  )
}
