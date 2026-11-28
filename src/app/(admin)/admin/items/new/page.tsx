import { AdminGuard } from "@/features/admin/components/AdminGuard";
import { ItemStudio } from "@/features/admin/components/ItemStudio";

export default async function AdminNewItemPage({
  searchParams,
}: {
  searchParams: Promise<{ blockId?: string; type?: string }>;
}) {
  const sp = await searchParams;
  const t = sp.type === "lab" || sp.type === "quiz" || sp.type === "practice" ? sp.type : "workshop";

  return (
    <AdminGuard>
      <ItemStudio blockId={sp.blockId} defaultType={t} />
    </AdminGuard>
  );
}
