'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthed, login } from '@/lib/adminStore';

export default function AdminLogin() {
  const router = useRouter();
  const [pw, setPw] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthed()) router.replace('/admin/dashboard/');
  }, [router]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (login(pw)) {
      router.replace('/admin/dashboard/');
    } else {
      setError('Wrong password — try again.');
      setPw('');
    }
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <span className="brand-mark" aria-hidden="true">H</span>
        <h1>Admin Sign-in</h1>
        <p>Enter the demo password to manage Honeycrumb's products and stock.</p>
        <form className="auth-form" onSubmit={onSubmit}>
          <input
            type="password"
            placeholder="Password"
            value={pw}
            onChange={(e) => { setPw(e.target.value); setError(''); }}
            autoFocus
          />
          {error && <div className="auth-error">{error}</div>}
          <button type="submit" className="btn btn-primary">Unlock the kitchen →</button>
        </form>
        <div className="auth-hint">
          Demo password: <strong>bakery123</strong>
        </div>
      </div>
    </div>
  );
}
