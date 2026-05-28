'use client';
import { useMemo } from 'react';
import { FilterBar } from '@/components/dashboard/filter-bar';
import { KpiCard } from '@/components/dashboard/kpi-card';
import { VisitorTrendChart, ChannelPerformanceChart } from '@/components/dashboard/charts';
import { AdvancedDataTable } from '@/components/dashboard/advanced-table';
import { mockData } from '@/lib/data/mock-data';
import { getOverview } from '@/lib/kpis';

export default function Page() {
  const overview = useMemo(() => getOverview(mockData), []);
  const trend = useMemo(() => Object.values(mockData.reduce<Record<string, {date:string;visitors:number}>>((acc, row) => {acc[row.date] ??= { date: row.date, visitors: 0 }; acc[row.date].visitors += row.visitors; return acc;}, {})), []);
  const channel = useMemo(() => Object.entries(mockData.reduce<Record<string, number>>((acc, r) => {(acc[r.channel] ??= 0); acc[r.channel]+=r.revenue; return acc;}, {})).map(([channel,revenue])=>({channel,revenue})), []);
  return <main className='min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 p-6'>
    <header className='mb-6'><h1 className='text-3xl font-bold text-champagne'>Casino Barcelona Visitor Intelligence</h1><p className='text-slate-400'>Executive dashboard · Grupo Perelada</p></header>
    <FilterBar />
    <section className='mt-6 grid gap-4 md:grid-cols-4'>
      <KpiCard title='Visitantes Totales' value={overview.visitors.toLocaleString('es-ES')} delta='+8.2% vs periodo anterior' />
      <KpiCard title='Recurrencia' value={`${(overview.recurrenceRate*100).toFixed(1)}%`} delta='+2.1 pp' />
      <KpiCard title='Revenue Estimado' value={`€${Math.round(overview.revenue).toLocaleString('es-ES')}`} delta='+11.4%' />
      <KpiCard title='NPS' value={overview.nps.toFixed(1)} delta='+1.8' />
    </section>
    <section className='mt-6 grid gap-4 lg:grid-cols-2'><VisitorTrendChart data={trend} /><ChannelPerformanceChart data={channel} /></section>
    <section className='mt-6'><AdvancedDataTable data={mockData.slice(0, 300)} /></section>
  </main>;
}
