import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { projects } from '@/lib/projects-data'
import { OWNER, SITE_URL } from '@/lib/site-config'
import { ProjectDetail } from './project-detail'

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) return {}

  const title = project.subtitle
  const description = project.description
  const url = `${SITE_URL}/projects/${project.slug}`

  return {
    title,
    description,
    keywords: [
      OWNER.name,
      project.name,
      project.kind,
      ...project.technologies,
      'Portfolio',
      'Full-Stack Developer',
    ],
    authors: [{ name: OWNER.name, url: SITE_URL }],
    creator: OWNER.name,

    openGraph: {
      type: 'article',
      locale: 'en_US',
      url,
      siteName: `${OWNER.name} — Portfolio`,
      title: `${title} | ${OWNER.name}`,
      description,
    },

    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${OWNER.name}`,
      description,
      creator: '@mohamedaminenasfi',
    },

    alternates: {
      canonical: url,
    },

    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) notFound()
  return <ProjectDetail project={project} allProjects={projects} />
}
