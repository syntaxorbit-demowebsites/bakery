'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthed } from '@/lib/adminStore';

export default function AuthGate({ children }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isAuthed()) {
      router.replace('/admin/');
    } else {
      setReady(true);
    }
  }, [router]);

  if (!ready) {
    return (
      <div className="auth-screen">
        <div style={{ fontFamily: 'var(--font-display)', color: 'var(--ink-soft)', letterSpacing: 1 }}>
          Checking access…
        </div>
      </div>
    );
  }
  return children;
}
