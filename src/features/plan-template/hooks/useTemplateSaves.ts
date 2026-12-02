'use client';

import { useEffect, useRef, useState } from 'react';
import { useQueryGet, useMutationPut, useMutationDelete } from '@/base/hooks';
import type { ApiResponse } from '@/base/api';
import {
  templateQueryKeys,
  templateMutationKeys,
} from '../constants/template-keys';

interface TemplateLikeResponse { liked: boolean; likeCount: number }
interface PendingLike {
  scope: string;
  id: string;
  liked: boolean;
  count: number | undefined;
}

export default function useTemplateSaves(ids: string[], onChange?: () => void) {
  const idsKey = [...ids].sort().join(',');
  const status = useQueryGet<
    ApiResponse<string[]> & { authenticated?: boolean }
  >({
    queryKey: templateQueryKeys.saveStatus(idsKey),
    endPoint: '/me/plan-template-saves/status',
    enabled: ids.length > 0,
    config: { params: { ids: idsKey } },
  });
  const save = useMutationPut<ApiResponse<TemplateLikeResponse | null>, string>({
    mutationKey: templateMutationKeys.save,
    endPoint: '/plan-templates',
    getEndPoint: (path, id) => `${path}/${encodeURIComponent(id)}/save`,
    getPayload: () => ({}),
  });
  const unsave = useMutationDelete<ApiResponse<TemplateLikeResponse | null>, string>({
    mutationKey: templateMutationKeys.unsave,
    endPoint: '/plan-templates',
    getEndPoint: (path, id) => `${path}/${encodeURIComponent(id)}/save`,
  });
  const lock = useRef(false);
  const [counts, setCounts] = useState<Record<string, { source: number | undefined; value: number }>>({});
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pendingLike, setPendingLike] = useState<PendingLike | null>(null);
  const scope = useRef<string | null>(idsKey);
  useEffect(() => {
    scope.current = idsKey;
    return () => { scope.current = null; };
  }, [idsKey]);
  const confirmedIds = status.isStale ? [] : (status.data?.data ?? []);
  const optimistic = pendingLike?.scope === idsKey ? pendingLike : null;
  const savedIds = optimistic
    ? optimistic.liked ? [...confirmedIds.filter(id => id !== optimistic.id), optimistic.id]
      : confirmedIds.filter(id => id !== optimistic.id)
    : confirmedIds;
  const confirmedCount = (id: string, initialCount?: number) => counts[id]?.source === initialCount
    ? counts[id]?.value ?? initialCount : initialCount;
  const error = save.error ?? unsave.error;

  const toggle = async (id: string, initialCount?: number) => {
    if (lock.current || status.isStale || status.error || status.data?.authenticated === false) return;
    lock.current = true;
    setActiveId(id);
    save.clearError();
    unsave.clearError();
    const wasSaved = confirmedIds.includes(id);
    const previousCount = confirmedCount(id, initialCount);
    const nextCount = typeof previousCount === 'number' && Number.isFinite(previousCount)
      ? Math.max(0, previousCount + (wasSaved ? -1 : 1)) : undefined;
    setPendingLike({ scope: idsKey, id, liked: !wasSaved, count: nextCount });
    try {
      const response = await (wasSaved ? unsave : save).mutateAsync(id);
      if (scope.current !== idsKey) return;
      const liked = response.data?.liked ?? !wasSaved;
      const finalCount = response.data && Number.isFinite(response.data.likeCount) && response.data.likeCount >= 0
        ? response.data.likeCount : liked === wasSaved ? previousCount : nextCount;
      if (finalCount !== undefined) {
        setCounts(previous => ({ ...previous, [id]: { source: initialCount, value: finalCount } }));
      }
      status.replaceData({
        ...status.data,
        status: 200,
        message: 'Saved templates',
        data: !liked
          ? confirmedIds.filter((item) => item !== id)
          : [...confirmedIds.filter(item => item !== id), id],
      });
      onChange?.();
    } catch {
    } finally {
      lock.current = false;
      if (scope.current !== null) setPendingLike(null);
    }
  };

  return {
    isGuest: status.data?.authenticated === false,
    savedIds,
    getLikeCount: (id: string, initialCount?: number) => optimistic?.id === id
      ? optimistic.count : confirmedCount(id, initialCount),
    toggle,
    activeId,
    error,
    pending: Boolean(pendingLike) || save.isPending || unsave.isPending,
    ready: !status.isStale && !status.error,
    statusError: status.error,
    retry: () => status.refetch(),
  };
}
