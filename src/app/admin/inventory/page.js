import AuthGate from '@/components/admin/AuthGate';
import InventoryClient from '@/components/admin/InventoryClient';

export default function InventoryPage() {
  return (
    <AuthGate>
      <InventoryClient />
    </AuthGate>
  );
}
