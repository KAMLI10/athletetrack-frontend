import { requireRole } from '@/lib/backend';
import { getDashboard } from '@/lib/dashboard';
import Waiting from '@/components/Waiting';
import MyAthletes from '@/components/MyAthletes';
import Programmes from '@/components/Programmes';

export default async function Page() {
  await requireRole('coach');
  const { accepted, athletes } = await getDashboard();
  // The dashboard opens only after a club has accepted the account.
  return accepted ? <div className="grid gap-8"><MyAthletes athletes={athletes} /><Programmes /></div> : <Waiting />;
}
