import type { Metadata, Viewport } from 'next'
import { OWNER, SITE_URL } from '@/lib/site-config'
import './globals.css'

const TITLE = `${OWNER.name} — Full-Stack Developer`
const DESCRIPTION =
  'Full-Stack Developer specializing in the MERN stack and Flutter. Building responsive web apps, cross-platform mobile apps, and scalable APIs. Available for freelance projects.'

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
    'MERN Stack',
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
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
