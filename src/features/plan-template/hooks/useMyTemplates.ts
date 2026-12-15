'use client';

import { useDebouncedValue, useQueryGet } from '@/base/hooks';
import type { ApiResponse } from '@/base/api';
import type { TemplateListing } from '../types';
import { templateQueryKeys } from '../constants/template-keys';

interface UseMyTemplatesParams { page?: number; size?: number; search?: string }

const useMyTemplates = ({
  page = 1,
  size = 12,
  search = '',
}: UseMyTemplatesParams = {}) => {
  const settled = useDebouncedValue(search);
  const isDebouncing = search !== settled;
  const query = useQueryGet<ApiResponse<TemplateListing>>({
    queryKey: templateQueryKeys.mine(page, size, settled),
    endPoint: '/me/plan-templates',
    enabled: !isDebouncing,
    config: { params: { page: page - 1, size, search: settled } },
  });
  return { ...query, isDebouncing, listing: query.isStale || isDebouncing ? null : query.data?.data };
};
export default useMyTemplates;
