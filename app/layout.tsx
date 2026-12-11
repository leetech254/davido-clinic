import type { Metadata } from 'next';
import './globals.css';
import { Shell } from '@/components/Shell';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://davido-clinic.leetec.online';
const title = 'Davido Linguistic Clinic';
const description = 'Davido Linguistic Clinic helps children, youth, adults, schools, and communities read, write, speak, and communicate confidently through patient language and literacy support.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: '%s | Davido Linguistic Clinic' },
  description,
  applicationName: 'Davido Linguistic Clinic',
  keywords: ['Davido Linguistic Clinic', 'learn to read and write Kenya', 'English literacy', 'Kiswahili literacy', 'reading support', 'writing support', 'French classes', 'German classes', 'Kenyan Sign Language'],
  authors: [{ name: 'Jamesdavidson Mukhwana Wambasi' }],
  creator: 'Davido Linguistic Clinic',
  category: 'education',
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined },
  alternates: { canonical: '/' },
  icons: { icon: '/davido-mark.svg', apple: '/davido-mark.svg' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: title,
    title,
    description,
    locale: 'en_KE',
    images: [{ url: '/images/davido-clinic-poster.jpg', width: 1200, height: 630, type: 'image/png', alt: 'Davido Linguistic Clinic — Read. Write. Speak. Connect.' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [{ url: '/images/davido-clinic-poster.jpg', alt: 'Davido Linguistic Clinic' }] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationData = { '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: title, alternateName: 'Davido Clinic', description, founder: { '@type': 'Person', name: 'Jamesdavidson Mukhwana Wambasi' }, url: siteUrl, logo: `${siteUrl}/davido-mark.svg`, areaServed: 'Kenya', slogan: 'Read. Write. Speak. Connect.' };
  const websiteData = { '@context': 'https://schema.org', '@type': 'WebSite', name: title, url: siteUrl, description, inLanguage: 'en-KE' };
  return <html lang="en"><body><Shell>{children}</Shell><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData) }} /></body></html>;
}
