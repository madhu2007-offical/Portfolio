import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseFile } from "@/components/ProjectCaseFile";
import { portfolio } from "@/data/portfolio";
import { getVisibleProjectBySlug, getVisibleProjects } from "@/lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return getVisibleProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getVisibleProjectBySlug(slug);

  if (!project) {
    return {
      title: `Not Found — ${portfolio.profile.brand}`,
    };
  }

  const title = `${project.title} — ${portfolio.profile.brand}`;

  return {
    title,
    description: project.summary,
    openGraph: {
      title,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function ProjectCaseFilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getVisibleProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto w-full max-w-4xl px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
      <ProjectCaseFile project={project} standalone />
    </article>
  );
}
