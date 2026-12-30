import { fromBackend } from './backend';

export type Coach = { name: string; email: string; phone?: string; speciality?: string };
export type Athlete = { id: string; name: string; email: string; profile: { birthDate?: string; phone?: string; heightCm?: number; weightKg?: number; level?: string; goal?: string; health?: string; emergencyName?: string; emergencyPhone?: string } };
export type Dashboard = { accepted: boolean; coach: Coach | null; athletes: Athlete[]; email: string; values: Record<string, string> };

export const getDashboard = () => fromBackend<Dashboard>('dashboard');
