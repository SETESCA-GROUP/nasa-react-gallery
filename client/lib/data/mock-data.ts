import { addDays, format, subDays } from 'date-fns';
import type { DailyRecord, Segment, Channel } from '@/types/dashboard';
const segments: Segment[] = ['VIP', 'Premium', 'Regular', 'Ocasional', 'Turista'];
const countries = ['España', 'Francia', 'Italia', 'Reino Unido', 'Alemania', 'EEUU', 'México', 'Países Bajos'];
const channels: Channel[] = ['Hotel', 'Web', 'Eventos', 'Partners', 'Redes Sociales', 'CRM'];
const campaigns = ['Summer Lights', 'High Rollers', 'Weekend Deluxe', 'Barca Nights', 'Smart CRM', 'Tourist Prime', 'Event Pulse', 'VIP Rescue'];
const segFactor: Record<Segment, number> = { VIP: 6.5, Premium: 3.2, Regular: 1.7, Ocasional: 1.1, Turista: 2.3 };
export const generateData = (): DailyRecord[] => {
  const start = subDays(new Date(), 89);
  const rows: DailyRecord[] = [];
  for (let i = 0; i < 90; i++) {
    const d = addDays(start, i); const dow = d.getDay(); const weekendBoost = dow === 5 || dow === 6 ? 1.35 : 1;
    for (const segment of segments) for (const country of countries) for (const channel of channels) {
      const base = Math.max(4, Math.round((18 + (i % 7) * 2) * weekendBoost * (segment === 'Turista' ? 1.4 : 1)));
      const visitors = base + (country === 'España' ? 6 : 0) + (channel === 'Web' ? 4 : 0);
      const recurring = Math.round(visitors * (segment === 'VIP' ? 0.78 : segment === 'Premium' ? 0.61 : 0.34));
      const revenue = Math.round(visitors * segFactor[segment] * (channel === 'CRM' ? 1.2 : 1) * 45);
      rows.push({ date: format(d, 'yyyy-MM-dd'), segment, country, channel, campaign: campaigns[(i + visitors) % campaigns.length], visitors, recurring, revenue, nps: 42 + (segment === 'VIP' ? 22 : 8) - (channel === 'Redes Sociales' ? 6 : 0), occupancy: Math.min(98, 45 + Math.round(visitors / 4)), hourBand: weekendBoost > 1 ? 'Noche' : i % 3 === 0 ? 'Tarde' : 'Madrugada' });
    }
  }
  return rows;
};
export const mockData = generateData();
