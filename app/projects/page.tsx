import type { Metadata } from 'next'
import { OWNER, SITE_URL } from '@/lib/site-config'
import { ProjectsIndex } from './projects-index'

export const metadata: Metadata = {
  title: 'All Projects',
  description:
    'Portfolio of web applications, mobile apps, and desktop tools by Mohamed Amine Nasfi — Full-Stack Developer & Mobile App Developer.',
  alternates: {
    canonical: `${SITE_URL}/projects`,
  },
}

export default function ProjectsPage() {
  return <ProjectsIndex />
}
