import type { DailyRecord } from '@/types/dashboard';
export const sum = (arr: number[]) => arr.reduce((a,b)=>a+b,0);
export const getOverview = (data: DailyRecord[]) => {
  const visitors = sum(data.map(d=>d.visitors));
  const recurring = sum(data.map(d=>d.recurring));
  const revenue = sum(data.map(d=>d.revenue));
  return { visitors, recurring, unique: visitors - recurring, recurrenceRate: visitors ? recurring/visitors : 0, avgTicket: visitors ? revenue/visitors : 0, revenue, nps: sum(data.map(d=>d.nps))/data.length, occupancy: sum(data.map(d=>d.occupancy))/data.length };
};
