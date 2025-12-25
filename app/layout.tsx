import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  // ✅ เพิ่มบรรทัดนี้: เพื่อกำหนด Base URL (ถ้าขึ้น Host จริงให้เปลี่ยนเป็น Domain ของคุณ)
  metadataBase: new URL('http://localhost:3000'), 

  title: 'DRE2 Platform - Dream to Do Project',
  description: 'ระบบพัฒนาศักยภาพและค้นหาตัวตนด้วย Data Science สำหรับนักเรียนมัธยม (Portfolio Project)',
  openGraph: {
    title: 'DRE2 Platform - Discover Your True Self',
    description: 'ค้นหา Passion และทีมที่ใช่ ด้วยระบบวิเคราะห์ข้อมูลอัจฉริยะ',
    images: ['/og-image.jpg'], // รูปนี้ต้องมีอยู่ใน folder public
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body className={inter.className}>{children}</body>
    </html>
  )
}