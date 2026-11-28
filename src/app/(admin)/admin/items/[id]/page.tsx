import { AdminGuard } from "@/features/admin/components/AdminGuard";
import { ItemStudio } from "@/features/admin/components/ItemStudio";

export default async function AdminEditItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <AdminGuard>
      <ItemStudio itemId={id} />
    </AdminGuard>
  );
}
