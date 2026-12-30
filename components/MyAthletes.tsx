import type { Athlete } from '@/lib/dashboard';
import { ageFrom } from '@/lib/age';

// Coach dashboard: the athletes the club assigned to this coach.
export default function MyAthletes({ athletes }: { athletes: Athlete[] }) {
  return (
    <section>
      <h1 className="mb-3 text-3xl">My athletes ({athletes.length})</h1>
      {!athletes.length && <p className="text-mute">No athlete yet. Your club manager assigns them to you.</p>}
      <div className="grid gap-4 md:grid-cols-2">{athletes.map(a => {
        const p = a.profile;
        return <article key={a.id} className="rounded-xl border border-line bg-card p-4">
          <h2 className="text-xl">{a.name}</h2>
          <p className="text-sm text-mute">{[ageFrom(p.birthDate) !== null && `${ageFrom(p.birthDate)} years old`, p.heightCm && `${p.heightCm} cm`, p.weightKg && `${p.weightKg} kg`, p.level].filter(Boolean).join(' · ')}</p>
          {p.goal && <p className="mt-2"><b>Goal:</b> {p.goal}</p>}
          <p className={p.health ? 'mt-1 text-amber-500' : 'mt-1'}><b>Health:</b> {p.health || 'Nothing reported'}</p>
          <p className="mt-2 text-sm">{[p.phone, a.email].filter(Boolean).join(' · ')}</p>
          {p.emergencyName && <p className="text-sm text-mute">Emergency: {p.emergencyName}, {p.emergencyPhone}</p>}
        </article>;
      })}</div>
    </section>
  );
}
