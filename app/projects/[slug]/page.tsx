import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { projects } from '@/lib/projects-data'
import { ProjectDetail } from './project-detail'

const SITE_URL = 'https://mohamedaminenasfi.dev'
const FULL_NAME = 'Mohamed Amine Nasfi'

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
      FULL_NAME,
      project.name,
      project.kind,
      ...project.technologies,
      'Portfolio',
      'Full-Stack Developer',
    ],
    authors: [{ name: FULL_NAME, url: SITE_URL }],
    creator: FULL_NAME,

    openGraph: {
      type: 'article',
      locale: 'en_US',
      url,
      siteName: `${FULL_NAME} — Portfolio`,
      title: `${title} | ${FULL_NAME}`,
      description,
    },

    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${FULL_NAME}`,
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
