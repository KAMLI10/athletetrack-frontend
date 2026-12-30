import { requireRole } from '@/lib/backend';
import { getDashboard } from '@/lib/dashboard';
import Waiting from '@/components/Waiting';
import MyCoach from '@/components/MyCoach';
import MyPlan from '@/components/MyPlan';

export default async function Page() {
  await requireRole('athlete');
  const { accepted, coach } = await getDashboard();
  // The dashboard opens only after a club has accepted the account.
  return accepted ? <div className="grid gap-8"><MyCoach coach={coach} /><MyPlan /></div> : <Waiting />;
}
