'use client';
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useGenerateAiPlan } from '@/features/plan/hooks/usePlanMutation';
import { initialPlannerValues, plannerErrors, plannerPayload, type AiPlannerValues, type AiPlannerStyle } from '../utils/planner-form';
interface UseAiPlannerFormParams {
  tripId: string | number;
  destination: string;
  days: number;
  currency: string;
  initialPeople?: number;
  enabled?: boolean;
}
const useAiPlannerForm = ({ tripId, destination, days, currency, initialPeople = 2, enabled = true }: UseAiPlannerFormParams) => {
  const t = useTranslations('aiPlanner');
  const initial = initialPlannerValues(initialPeople, currency);
  const [values, setValues] = useState<AiPlannerValues>(initial);
  const [attempted, setAttempted] = useState(false);
  const [failed, setFailed] = useState(false);
  const inFlight = useRef(false);
  const mounted = useRef(false);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  const mutation = useGenerateAiPlan({ tripId });
  const errors = plannerErrors(destination, days, values);
  const valid = !Object.values(errors).some(Boolean);
  const dirty = JSON.stringify(values) !== JSON.stringify(initial);
  const update = (patch: Partial<AiPlannerValues>) => { setValues(previous => ({ ...previous, ...patch })); setFailed(false); };
  const toggleStyle = (style: AiPlannerStyle) => update({ styles: values.styles.includes(style) ? values.styles.filter(value => value !== style) : [...values.styles, style] });
  const reset = () => { setValues(initial); setAttempted(false); setFailed(false); mutation.reset(); };
  const submit = async () => {
    if (!enabled || inFlight.current || mutation.isPending) return false;
    setAttempted(true);
    if (!valid) return false;
    inFlight.current = true; setFailed(false);
    try {
      await mutation.generateAiPlanAsync(plannerPayload(destination, days, values, values.styles.map(style => t(`styles.${style}`))));
      return mounted.current;
    } catch { if (mounted.current) setFailed(true); return false; }
    finally { inFlight.current = false; }
  };
  return { values, errors, attempted, failed, valid, dirty, update, toggleStyle, reset, submit, pending: mutation.isPending };
};
export default useAiPlannerForm;
