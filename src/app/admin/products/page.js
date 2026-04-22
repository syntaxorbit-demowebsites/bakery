import AuthGate from '@/components/admin/AuthGate';
import ProductsClient from '@/components/admin/ProductsClient';

export default function ProductsPage() {
  return (
    <AuthGate>
      <ProductsClient />
    </AuthGate>
  );
}
