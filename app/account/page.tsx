import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/backend';
import { getDashboard } from '@/lib/dashboard';
import Account from '@/components/views/Account';

export default async function Page() {
  const me = await currentUser();
  if (!me) redirect('/login');
  const { email, values } = await getDashboard();
  return <Account role={me.role} email={email} values={values} />;
}
