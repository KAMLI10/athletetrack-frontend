import type { Coach } from '@/lib/dashboard';

// Athlete dashboard: the coach the club assigned.
export default function MyCoach({ coach }: { coach: Coach | null }) {
  return (
    <section className="rounded-xl border border-line bg-card p-4">
      <h2 className="text-xl">My coach</h2>
      {coach ? <><p className="mt-1 font-semibold">{coach.name} <span className="font-normal text-mute">{coach.speciality}</span></p>
        <p className="text-sm">{[coach.phone, coach.email].filter(Boolean).join(' · ')}</p></>
        : <p className="mt-1 text-mute">No coach yet. Your club will assign one.</p>}
    </section>
  );
}
