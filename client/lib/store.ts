'use client';
import { create } from 'zustand';
import type { Filters } from '@/types/dashboard';
const now = new Date().toISOString().slice(0,10);
interface FilterState {filters: Filters; setFilters: (next: Partial<Filters>) => void;}
export const useFilterStore = create<FilterState>((set)=>({filters:{startDate:'2026-03-01',endDate:now,segment:'All',country:'All',channel:'All',visitorType:'All',campaign:'All',hourBand:'All'}, setFilters:(next)=>set((s)=>({filters:{...s.filters,...next}}))}));
