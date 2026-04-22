import Toast from '@/components/admin/Toast';

export const metadata = {
  title: 'Honeycrumb Admin',
};

export default function AdminLayout({ children }) {
  return (
    <>
      {children}
      <Toast />
    </>
  );
}
