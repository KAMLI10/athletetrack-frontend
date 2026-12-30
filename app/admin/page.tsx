import { requireRole } from '@/lib/backend';
import View from '@/components/views/Admin';

export default async function Page() {
  await requireRole('admin');
  return <View />;
}
