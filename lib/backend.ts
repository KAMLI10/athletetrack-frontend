import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const BACKEND = process.env.BACKEND_URL || 'http://localhost:4000';

export type User = { id: string; name: string; role: string };

// Used by pages rendered on the server: asks the backend, with the visitor's login cookie.
export async function fromBackend<T>(path: string): Promise<T> {
  const res = await fetch(`${BACKEND}/api/${path}`, { headers: { cookie: (await cookies()).toString() }, cache: 'no-store' });
  if (res.status === 401) redirect('/login');
  if (!res.ok) throw new Error('The backend did not answer correctly.');
  return res.json();
}

export async function currentUser() {
  return (await fromBackend<{ user: User | null }>('auth/me')).user;
}

// Use at the top of every protected page.
export async function requireRole(role: string) {
  const user = await currentUser();
  if (user?.role !== role) redirect('/login');
  return user;
}
