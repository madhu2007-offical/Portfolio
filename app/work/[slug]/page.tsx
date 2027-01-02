import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/CaseStudyView";
import { siteData } from "@/data/perez";

export const dynamicParams = false;

export function generateStaticParams() {
  return siteData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = siteData.projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project Not Found — PEREZ" };
  }

  return {
    title: `${project.title} — PEREZ Case Study`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = siteData.projects.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = siteData.projects[index];
  const nextProject = siteData.projects[(index + 1) % siteData.projects.length];

  return <CaseStudyView project={project} nextProject={nextProject} />;
}
