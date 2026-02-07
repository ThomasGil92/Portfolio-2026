import { Metadata } from "next";
import { AdminDashboard } from "./components/AdminDashboard";
import { AdminAuthGuard } from "./components/AdminAuthGuard";

export const metadata: Metadata = {
  title: "Admin Dashboard | Visitor Analytics",
  description: "View visitor analytics and statistics",
};

export default function AdminPage() {
  return (
    <AdminAuthGuard>
      <main className="min-h-screen bg-background">
        <AdminDashboard />
      </main>
    </AdminAuthGuard>
  );
}
