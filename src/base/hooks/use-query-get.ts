'use client';

import { subscribeDataRefresh } from '@/base/utils/data-refresh';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { AxiosRequestConfig } from 'axios';

import {
  axiosGet,
  normalizeApiError,
  type ApiError,
  type QueryKey,
} from '@/base/api';

interface QueryCallbacks<TResponse> {
  onSuccess?: (data: TResponse) => void | Promise<void>;
  onError?: (error: ApiError) => void | Promise<void>;
}



interface InFlightRequestEntry {
  promise: Promise<unknown>;
  sharedAbortController: AbortController;
  subscribers: Set<AbortController>;
}

const inFlightRequests = new Map<string, InFlightRequestEntry>();

interface UseQueryGetParams<TResponse> {
  queryKey: QueryKey;
  endPoint: string;
  enabled?: boolean;
  options?: QueryCallbacks<TResponse>;
  getEndPoint?: (endPoint: string) => string;
  config?: AxiosRequestConfig;
}

const useQueryGet = <TResponse>({
  queryKey,
  endPoint,
  enabled = true,
  options,
  getEndPoint,
  config,
}: UseQueryGetParams<TResponse>) => {
  const [data, setData] = useState<TResponse | null>(null);
  const [dataQueryKey, setDataQueryKey] = useState<string | null>(null);
  const [error, setError] = useState<ApiError | null>(null);
  const [errorQueryKey, setErrorQueryKey] = useState<string | null>(null);
  const [isFetching, setIsFetching] = useState(false);
  const mountedRef = useRef(false);
  const requestVersionRef = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);
  const requestRef = useRef({
    queryKey,
    endPoint,
    options,
    getEndPoint,
    config,
  });

  const queryKeyValue = JSON.stringify(queryKey);

  useEffect(() => {
    requestRef.current = { queryKey, endPoint, options, getEndPoint, config };
  });

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
      requestVersionRef.current += 1;
      abortControllerRef.current?.abort();
    };
  }, []);

  const refetch = useCallback(async (): Promise<TResponse> => {
    const requestVersion = requestVersionRef.current + 1;
    const currentRequest = requestRef.current;
    const resolvedEndPoint =
      currentRequest.getEndPoint?.(currentRequest.endPoint) ??
      currentRequest.endPoint;
    const serializedQueryKey = JSON.stringify(currentRequest.queryKey);
    const cacheKey = `${serializedQueryKey}::${resolvedEndPoint}::${JSON.stringify(currentRequest.config?.params ?? {})}`;

    const localAbortController = new AbortController();
    abortControllerRef.current?.abort();
    abortControllerRef.current = localAbortController;
    requestVersionRef.current = requestVersion;
    setIsFetching(true);
    setError(null);

    let entry = inFlightRequests.get(cacheKey);

    if (!entry) {
      const sharedAbortController = new AbortController();
      const subscribers = new Set<AbortController>([localAbortController]);

      // merge many requests to the same endpoint into a single request
      const fetchPromise = axiosGet<TResponse>(resolvedEndPoint, {
        ...currentRequest.config,
        signal: sharedAbortController.signal,
      }).finally(() => {
        // An aborted request may settle after a replacement has taken its key.
        if (inFlightRequests.get(cacheKey)?.sharedAbortController === sharedAbortController) {
          inFlightRequests.delete(cacheKey);
        }
      });

      entry = {
        promise: fetchPromise,
        sharedAbortController,
        subscribers,
      };
      inFlightRequests.set(cacheKey, entry);
    } else {
      entry.subscribers.add(localAbortController);
    }

    const currentEntry = entry;
    const onLocalAbort = () => {
      currentEntry.subscribers.delete(localAbortController);
      if (currentEntry.subscribers.size === 0) {
        currentEntry.sharedAbortController.abort();
        if (inFlightRequests.get(cacheKey) === currentEntry) {
          inFlightRequests.delete(cacheKey);
        }
      }
    };

    localAbortController.signal.addEventListener('abort', onLocalAbort, {
      once: true,
    });

    try {
      let responseData: TResponse;

      try {
        responseData = (await currentEntry.promise) as TResponse;
        if (localAbortController.signal.aborted) {
          throw new DOMException('Aborted', 'AbortError');
        }
      } catch (requestError: unknown) {
        const apiError = normalizeApiError(requestError);
        const isCurrentRequest =
          mountedRef.current && requestVersionRef.current === requestVersion;

        if (isCurrentRequest && !localAbortController.signal.aborted) {
          setError(apiError);
          setErrorQueryKey(serializedQueryKey);
          await Promise.allSettled([
            currentRequest.options?.onError?.(apiError),
          ]);
        }

        throw apiError;
      }

      const isCurrentRequest =
        mountedRef.current && requestVersionRef.current === requestVersion;

      if (isCurrentRequest && !localAbortController.signal.aborted) {
        setData(responseData);
        setDataQueryKey(serializedQueryKey);
        await currentRequest.options?.onSuccess?.(responseData);
      }

      return responseData;
    } finally {
      localAbortController.signal.removeEventListener('abort', onLocalAbort);
      currentEntry.subscribers.delete(localAbortController);

      if (mountedRef.current && requestVersionRef.current === requestVersion) {
        setIsFetching(false);
        abortControllerRef.current = null;
      }
    }
  }, []);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      void refetch().catch(() => undefined);
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
      requestVersionRef.current += 1;
      abortControllerRef.current?.abort();
      abortControllerRef.current = null;
      setIsFetching(false);
    };
  }, [enabled, queryKeyValue, refetch]);

  const replaceData = useCallback((responseData: TResponse) => {
    requestVersionRef.current += 1;
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setData(responseData);
    setDataQueryKey(JSON.stringify(requestRef.current.queryKey));
    setError(null);
    setIsFetching(false);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  useEffect(() => {
    if (enabled) return subscribeDataRefresh(refetch);
  }, [enabled, refetch]);

  return {
    queryKey,
    data,
    isStale: dataQueryKey !== queryKeyValue,
    error: errorQueryKey === queryKeyValue ? error : null,
    isFetching,
    isLoading: isFetching && data === null,
    refetch,
    clearError,
    replaceData,
  };
};

export default useQueryGet;
