export type Segment = 'VIP' | 'Premium' | 'Regular' | 'Ocasional' | 'Turista';
export type Channel = 'Hotel' | 'Web' | 'Eventos' | 'Partners' | 'Redes Sociales' | 'CRM';
export interface DailyRecord {date: string; segment: Segment; country: string; channel: Channel; campaign: string; visitors: number; recurring: number; revenue: number; nps: number; occupancy: number; hourBand: 'Tarde'|'Noche'|'Madrugada';}
export interface Filters {startDate: string; endDate: string; segment: Segment | 'All'; country: string; channel: Channel | 'All'; visitorType: 'All'|'Nuevo'|'Recurrente'|'VIP'; campaign: string; hourBand: 'All'|'Tarde'|'Noche'|'Madrugada';}
