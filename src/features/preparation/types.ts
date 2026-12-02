import type { ChecklistCategory } from '@/features/plan/types';
import type { TripWeather } from '@/features/trip/types/weather';
export interface PreparationSummary {
  active: boolean;
  checklistTotal: number;
  checklistRemaining: number;
  emptyDays: { id: string; dayNumber: number }[];
}
export interface PackingSuggestions {
  destination: string;
  weather: TripWeather['summary'];
  items: { title: string; category: ChecklistCategory }[];
}
