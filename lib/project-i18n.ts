import type { Lang } from './i18n'
import type { Project } from './projects-data'
import type { ProjectTranslation } from './projects-fr'
import { projectsFr } from './projects-fr'
import { projectsIt } from './projects-it'

const projectI18n: Partial<Record<Lang, Record<string, ProjectTranslation>>> = {
  fr: projectsFr,
  it: projectsIt,
}

/** Returns the project with subtitle/description/features/challenges translated for the given language. */
export function localizeProject(project: Project, lang: Lang): Project {
  const t = lang === 'en' ? undefined : projectI18n[lang]?.[project.slug]
  if (!t) return project
  return { ...project, ...t }
}
