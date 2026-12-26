import { notFound } from "next/navigation";
import { ProjectDrawer } from "@/components/ProjectDrawer";
import { getVisibleProjectBySlug } from "@/lib/projects";

export default async function InterceptedProjectDrawerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getVisibleProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDrawer project={project} />;
}
