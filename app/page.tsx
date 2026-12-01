import type { Metadata } from 'next'
import { OWNER, SITE_URL } from '@/lib/site-config'
import { Portfolio } from './portfolio'

export const metadata: Metadata = {
  title: `${OWNER.name} — Full-Stack Developer`,
  description:
    'Full-Stack Developer specializing in the MERN stack and Flutter. Building responsive web apps, cross-platform mobile apps, and scalable APIs. Available for freelance projects.',
  alternates: {
    canonical: SITE_URL,
  },
}

export default function Page() {
  return <Portfolio />
}
