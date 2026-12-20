import { notFound } from "next/navigation";
import { ProjectData } from "@/app/Component/Data";
import ProjectDetail from "./ProjectDetail";

// Only the ids below exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return ProjectData.map((project) => ({ id: String(project.id) }));
}

export default function Page({ params }) {
  const project = ProjectData.find((item) => String(item.id) === params.id);
  if (!project) notFound();
  return <ProjectDetail data={project} />;
}
