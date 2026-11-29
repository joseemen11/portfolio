
import { notFound } from "next/navigation";
import { isLocale, labels } from "../../data/portfolio";
import { pageMetadata } from "../../data/metadata";
import { projects } from "../../data/projects";
import { Frame, ProjectGrid } from "../../ui";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return pageMetadata(locale, "/projects", labels.all[locale], labels.projectsIntro[locale]);
}

export default async function Projects({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <Frame locale={locale} path="/projects">
    <div className="shell index-page">
      <header className="page-heading"><h1>{labels.all[locale]}</h1><p>{labels.projectsIntro[locale]}</p></header>
      <ProjectGrid items={projects} locale={locale} />
    </div>
  </Frame>;
}
