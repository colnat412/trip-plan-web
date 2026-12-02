import type { GenerateAiPlanPayload } from '@/features/plan/types';
export const AI_PLANNER_STYLES = ['relaxed', 'discovery', 'food', 'budget'] as const;
export type AiPlannerStyle = typeof AI_PLANNER_STYLES[number];
export interface AiPlannerValues {
  people?: number;
  budget?: number;
  preferences: string;
  styles: AiPlannerStyle[];
}
export const initialPlannerValues = (people: number, currency: string): AiPlannerValues => ({
  people: Number.isInteger(people) && people > 0 ? people : 2,
  budget: currency === 'VND' ? 5000000 : undefined,
  preferences: '', styles: [],
});
export function plannerErrors(destination: string, days: number, values: AiPlannerValues) {
  return {
    destination: !destination.trim(),
    days: !Number.isInteger(days) || days < 1 || days > 30,
    people: !Number.isInteger(values.people) || Number(values.people) < 1 || Number(values.people) > 2147483647,
    budget: !Number.isFinite(values.budget) || Number(values.budget) <= 0 || Number(values.budget) > 9999999999999.99,
    preferences: values.preferences.length > 1000,
  };
}
export function plannerPayload(destination: string, days: number, values: AiPlannerValues, labels: string[]): GenerateAiPlanPayload {
  return { destination: destination.trim(), days, people: Number(values.people), budget: Number(values.budget),
    preferences: [...labels, values.preferences.trim()].filter(Boolean).join('; ') };
}
