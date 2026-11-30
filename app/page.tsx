import type { Metadata } from 'next'
import { Portfolio } from './portfolio'

export const metadata: Metadata = {
  title: 'Mohamed Amine Nasfi — Full-Stack Developer',
  description:
    'Full-Stack Developer specializing in the MERN stack and Flutter. Building responsive web apps, cross-platform mobile apps, and scalable APIs. Available for freelance projects.',
  alternates: {
    canonical: 'https://mohamedaminenasfi.dev',
  },
}

export default function Page() {
  return <Portfolio />
}
