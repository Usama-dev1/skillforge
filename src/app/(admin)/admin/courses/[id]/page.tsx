import { AdminGuard } from "@/features/admin/components/AdminGuard";
import { CourseDetailManager } from "@/features/admin/components/CourseDetailManager";

export default async function AdminCoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <AdminGuard>
      <CourseDetailManager courseId={id} />
    </AdminGuard>
  );
}
