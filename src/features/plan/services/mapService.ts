import { formatDuration } from '@/base/utils/duration';
export { formatDuration } from '@/base/utils/duration';
import { axiosClient } from '@/base/api/axios-client';
import type {
  DistanceResult,
  PlanActivity,
  RouteSegment,
} from '../types';

const MATRIX_BATCH_SIZE = 25;
const pendingDistanceRequests = new Map<
  string,
  Promise<Map<string, DistanceResult>>
>();

export const formatDistance = (meters: number): string => {
  if (meters < 1000) {
    return `${meters} m`;
  }
  const km = (meters / 1000).toFixed(1);
  return `${km} km`;
};

export function fetchDistanceMatrix(
  origins: string[],
  destinations: string[],
  lang = 'vi',
  destinationContext?: string,
): Promise<Map<string, DistanceResult>> {
  const requestKey = JSON.stringify([
    origins,
    destinations,
    lang,
    destinationContext ?? '',
  ]);
  const pendingRequest = pendingDistanceRequests.get(requestKey);
  if (pendingRequest) return pendingRequest;

  // Các nơi cần cùng ma trận dùng chung request đang chạy, như useQueryGet.
  // Xóa cả khi thành công/lỗi: lần tải hoặc retry sau vẫn gọi backend mới.
  const request = requestDistanceMatrix(
    origins,
    destinations,
    lang,
    destinationContext,
  ).finally(() => {
    pendingDistanceRequests.delete(requestKey);
  });
  pendingDistanceRequests.set(requestKey, request);
  return request;
}

interface MapServiceRowParams { elements: Array<DistanceResult & { status: string }> }

async function requestDistanceMatrix(
  origins: string[],
  destinations: string[],
  lang = 'vi',
  destinationContext?: string,
): Promise<Map<string, DistanceResult>> {
  const results = new Map<string, DistanceResult>();
  for (
    let originOffset = 0;
    originOffset < origins.length;
    originOffset += MATRIX_BATCH_SIZE
  ) {
    for (
      let destinationOffset = 0;
      destinationOffset < destinations.length;
      destinationOffset += MATRIX_BATCH_SIZE
    ) {
      const originBatch = origins.slice(
        originOffset,
        originOffset + MATRIX_BATCH_SIZE,
      );
      const destinationBatch = destinations.slice(
        destinationOffset,
        destinationOffset + MATRIX_BATCH_SIZE,
      );
      const response = await axiosClient.post('/maps/distance', {
        origins: originBatch,
        destinations: destinationBatch,
        language: lang,
        destinationContext,
      });
      const data = response.data;
      if (
        data?.status !== 'OK' ||
        !Array.isArray(data.rows) ||
        data.rows.length !== originBatch.length
      ) {
        throw new Error('Map service route matrix is unavailable');
      }
      data.rows.forEach(
        (
          row: MapServiceRowParams,
          originIndex: number,
        ) => {
          if (
            !Array.isArray(row.elements) ||
            row.elements.length !== destinationBatch.length
          ) {
            throw new Error('Invalid route matrix');
          }
          row.elements.forEach((element, destinationIndex) => {
            if (
              element.status === 'OK' &&
              element.source === 'vietmap' &&
              Number.isFinite(element.distance?.value) &&
              element.distance.value >= 0 &&
              Number.isFinite(element.duration?.value) &&
              element.duration.value >= 0
            ) {
              const origin = originBatch[originIndex];
              const destination = destinationBatch[destinationIndex];
              results.set(`${origin}:::${destination}`, {
                ...element,
                duration: {
                  ...element.duration,
                  text: formatDuration(element.duration.value, lang),
                },
              });
            }
          });
        },
      );
    }
  }
  return results;
}

export const routingAddress = (activity: PlanActivity) => activity.pin
  ? activity.pin.latitude.toFixed(7) + ',' + activity.pin.longitude.toFixed(7)
  : activity.location?.trim() || '';

export async function getConsecutiveDistances(
  activities: PlanActivity[],
  lang = 'vi',
  destinationContext?: string,
): Promise<{
  segments: RouteSegment[];
  totalDistanceMeters: number;
  totalDurationSeconds: number;
  formattedTotalDistance: string;
  formattedTotalDuration: string;
}> {
  const activitiesWithLocation = activities.map(a => ({ ...a, location: routingAddress(a) }));

  if (activitiesWithLocation.length < 2) {
    return {
      segments: [],
      totalDistanceMeters: 0,
      totalDurationSeconds: 0,
      formattedTotalDistance: '0 km',
      formattedTotalDuration: formatDuration(0, lang),
    };
  }

  const origins: string[] = [];
  const destinations: string[] = [];

  for (let i = 0; i < activitiesWithLocation.length - 1; i++) {
    const originLocation = activitiesWithLocation[i].location!.trim();
    const destinationLocation = activitiesWithLocation[i + 1].location!.trim();
    if (!originLocation || !destinationLocation) continue;
    if (!origins.includes(originLocation)) origins.push(originLocation);
    if (!destinations.includes(destinationLocation))
      destinations.push(destinationLocation);
  }

  const matrix = !origins.length ? new Map<string, DistanceResult>() : await fetchDistanceMatrix(
    origins,
    destinations,
    lang,
    destinationContext,
  );

  const segments: RouteSegment[] = [];
  let totalDistanceMeters = 0;
  let totalDurationSeconds = 0;

  for (let i = 0; i < activitiesWithLocation.length - 1; i++) {
    const fromActivity = activitiesWithLocation[i];
    const toActivity = activitiesWithLocation[i + 1];
    const originLocation = fromActivity.location!.trim();
    const destinationLocation = toActivity.location!.trim();

    const info = matrix.get(`${originLocation}:::${destinationLocation}`);
    // Không có tuyến bản đồ thì để connector hiện trạng thái chưa có dữ liệu.
    if (!info) continue;

    totalDistanceMeters += info.distance.value;
    totalDurationSeconds += info.duration.value;

    segments.push({
      fromActivityId: fromActivity.id,
      toActivityId: toActivity.id,
      origin: originLocation,
      destination: destinationLocation,
      distance: info.distance,
      duration: info.duration,
      isEstimated: info.isEstimated,
      source: info.source,
    });
  }

  return {
    segments,
    totalDistanceMeters,
    totalDurationSeconds,
    formattedTotalDistance: formatDistance(totalDistanceMeters),
    formattedTotalDuration: formatDuration(totalDurationSeconds, lang),
  };
}
