import AuthGate from '@/components/admin/AuthGate';
import DashboardClient from '@/components/admin/DashboardClient';

export default function DashboardPage() {
  return (
    <AuthGate>
      <DashboardClient />
    </AuthGate>
  );
}
