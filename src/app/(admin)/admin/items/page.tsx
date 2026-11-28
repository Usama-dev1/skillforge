import { AdminGuard } from "@/features/admin/components/AdminGuard";
import { AdminItemsView } from "@/features/admin/components/AdminItemsView";

export default function AdminItemsPage() {
  return (
    <AdminGuard>
      <AdminItemsView />
    </AdminGuard>
  );
}
