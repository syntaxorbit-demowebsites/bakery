'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { logout } from '@/lib/adminStore';

const items = [
  { href: '/admin/dashboard/', label: 'Dashboard', icon: '◐' },
  { href: '/admin/products/', label: 'Products', icon: '🥐' },
  { href: '/admin/inventory/', label: 'Inventory', icon: '📦' },
];

export default function AdminSidebar() {
  const path = usePathname();
  const router = useRouter();

  const onLogout = () => {
    logout();
    router.replace('/admin/');
  };

  return (
    <aside className="admin-sidebar">
      <Link href="/admin/dashboard/" className="brand">
        <span className="brand-mark" aria-hidden="true">H</span>
        Honeycrumb
      </Link>

      {items.map((it) => (
        <Link
          key={it.href}
          href={it.href}
          className={`admin-nav-item${path.startsWith(it.href) ? ' active' : ''}`}
        >
          <span className="admin-nav-icon" aria-hidden="true">{it.icon}</span>
          {it.label}
        </Link>
      ))}

      <Link href="/" className="admin-nav-item" style={{ marginTop: 'auto' }}>
        <span className="admin-nav-icon" aria-hidden="true">↗</span>
        View site
      </Link>
      <button className="admin-logout" onClick={onLogout}>Sign out</button>
    </aside>
  );
}
