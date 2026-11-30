import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const SITE_URL = 'https://mohamedaminenasfi.dev'
const FULL_NAME = 'Mohamed Amine Nasfi'
const TITLE = `${FULL_NAME} — Full-Stack Developer`
const DESCRIPTION =
  'Full-Stack Developer specializing in the MERN stack and Flutter. Building responsive web apps, cross-platform mobile apps, and scalable APIs. Available for freelance projects.'

export const metadata: Metadata = {
  /* ── Core ── */
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | ${FULL_NAME}`,
  },
  description: DESCRIPTION,
  keywords: [
    'Mohamed Amine Nasfi',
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
  authors: [{ name: FULL_NAME, url: SITE_URL }],
  creator: FULL_NAME,
  publisher: FULL_NAME,

  /* ── Open Graph ── */
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: `${FULL_NAME} — Portfolio`,
    title: TITLE,
    description: DESCRIPTION,
  },

  /* ── Twitter / X ── */
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    creator: '@mohamedaminenasfi',
  },

  /* ── Robots ── */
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

  /* ── Canonical ── */
  alternates: {
    canonical: SITE_URL,
  },

  /* ── Icons ── */
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png',  media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
    shortcut: '/icon.svg',
  },

  /* ── PWA / Mobile ── */
  applicationName: 'Mohamed Amine Nasfi — Portfolio',
  appleWebApp: {
    capable: true,
    title: 'Mohamed Amine',
    statusBarStyle: 'default',
  },
  formatDetection: {
    telephone: false,
  },

  /* ── Verification (add your keys when ready) ── */
  // verification: {
  //   google: 'YOUR_GOOGLE_SITE_VERIFICATION_TOKEN',
  // },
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
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
