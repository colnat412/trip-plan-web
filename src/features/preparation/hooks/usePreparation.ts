'use client';
import { useMutationPost, useQueryGet } from '@/base/hooks';
import type { ApiResponse } from '@/base/api';
import type { PreparationSummary, PackingSuggestions } from '../types';
import { useUserContext } from '@/features/user/context/UserContext';
export const usePreparation = (tripId: string | number, enabled = true) => {
  const { user } = useUserContext();
  const query = useQueryGet<ApiResponse<PreparationSummary>>({
    queryKey: ['preparation', user?.id, tripId], endPoint: `/trip/${tripId}/preparation`, enabled: enabled && Boolean(user?.id),
  });
  return { ...query, summary: enabled && Boolean(user?.id) && !query.isStale && !query.error ? query.data?.data : undefined };
};
export const usePackingSuggestions = (tripId: string | number, language: string) =>
  useMutationPost<ApiResponse<PackingSuggestions>, Record<string, never>>({
    mutationKey: ['preparation', 'suggestions', tripId, language],
    endPoint: `/trip/${tripId}/preparation/suggestions?language=${language === 'en' ? 'en' : 'vi'}`,
    config: { timeout: 45000 },
  });
