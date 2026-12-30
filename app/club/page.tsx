import { requireRole } from '@/lib/backend';
import View from '@/components/views/Club';

export default async function Page() {
  await requireRole('director');
  return <View />;
}
