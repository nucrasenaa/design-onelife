import type { Metadata } from 'next';
import './globals.css';
import { ogImageHost, siteUrl } from '@/lib/site';

const ogImageUrl = new URL('/og-design-onelife.svg', ogImageHost).toString();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Design onelife | งานออกแบบที่หยิบไปใช้ได้จริง',
  description: 'Design onelife ออกแบบกราฟิก โลโก้ ตราปั๊ม สัญลักษณ์ และสื่อสิ่งพิมพ์จากแม่สอด จังหวัดตาก',
  openGraph: {
    title: 'Design onelife | งานออกแบบที่หยิบไปใช้ได้จริง',
    description: 'ออกแบบกราฟิก โลโก้ ตราปั๊ม สัญลักษณ์ และสื่อสิ่งพิมพ์สำหรับธุรกิจของคุณ',
    url: siteUrl,
    siteName: 'Design onelife',
    locale: 'th_TH',
    type: 'website',
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: 'Design onelife graphic design studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Design onelife | งานออกแบบที่หยิบไปใช้ได้จริง',
    description: 'ออกแบบกราฟิก โลโก้ ตราปั๊ม สัญลักษณ์ และสื่อสิ่งพิมพ์สำหรับธุรกิจของคุณ',
    images: [ogImageUrl],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
