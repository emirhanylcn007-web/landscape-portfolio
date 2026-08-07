import { ProjectForm } from "@/components/admin/project-form"

interface EditProjectPageProps {
  params: Promise<{ slug: string }>
}

export default async function AdminEditProjectPage({
  params,
}: EditProjectPageProps) {
  const { slug } = await params
  return <ProjectForm slug={slug} />
}
