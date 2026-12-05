import type { Metadata } from 'next'
import { OWNER, SITE_URL } from '@/lib/site-config'
import { Portfolio } from './portfolio'

export const metadata: Metadata = {
  title: `${OWNER.name} — Full-Stack Developer & Mobile App Developer`,
  description:
    'Full-Stack Developer & Mobile App Developer building scalable web platforms and cross-platform mobile applications — from concept to production. Available for freelance projects.',
  alternates: {
    canonical: SITE_URL,
  },
}

export default function Page() {
  return <Portfolio />
}
