import type { Metadata, Viewport } from 'next'
import { OWNER, SITE_URL } from '@/lib/site-config'
import { LanguageProvider } from '@/lib/i18n'
import './globals.css'

const TITLE = `${OWNER.name} — Full-Stack Developer & Mobile App Developer`
const DESCRIPTION =
  'Full-Stack Developer & Mobile App Developer building scalable web platforms and cross-platform mobile applications — from concept to production. Available for freelance projects.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | ${OWNER.name}`,
  },
  description: DESCRIPTION,
  keywords: [
    OWNER.name,
    'Full-Stack Developer',
    'Mobile App Developer',
    'Full-Stack Web Development',
    'Web & Mobile Applications',
    'React',
    'Next.js',
    'Node.js',
    'MongoDB',
    'Express.js',
    'Flutter',
    'JavaScript',
    'TypeScript',
    'Web Developer',
    'Freelance',
    'Tunisia',
    'Upwork',
  ],
  authors: [{ name: OWNER.name, url: SITE_URL }],
  creator: OWNER.name,
  publisher: OWNER.name,

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: `${OWNER.name} — Portfolio`,
    title: TITLE,
    description: DESCRIPTION,
  },

  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    creator: '@mohamedaminenasfi',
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

  alternates: {
    canonical: SITE_URL,
  },

  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
    shortcut: '/icon.svg',
  },

  applicationName: `${OWNER.name} — Portfolio`,
  appleWebApp: {
    capable: true,
    title: 'Mohamed Amine',
    statusBarStyle: 'default',
  },
  formatDetection: {
    telephone: false,
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: OWNER.name,
  url: SITE_URL,
  email: `mailto:${OWNER.email}`,
  telephone: OWNER.phone,
  address: { '@type': 'PostalAddress', addressCountry: 'TN', addressLocality: 'Tunisia' },
  jobTitle: 'Full-Stack Developer & Mobile App Developer',
  description: DESCRIPTION,
  sameAs: [OWNER.github, OWNER.linkedin, OWNER.upwork],
  alumniOf: { '@type': 'EducationalOrganization', name: 'Higher School of Applied Sciences and Technology (ESSAT)' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f4f3ef',
  userScalable: true,
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  )
}
