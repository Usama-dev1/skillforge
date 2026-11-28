import { AdminDashboardView } from "@/features/admin/components/AdminDashboardView";
import { AdminGuard } from "@/features/admin/components/AdminGuard";

export default function AdminPage() {
  return (
    <AdminGuard>
      <AdminDashboardView />
    </AdminGuard>
  );
}
