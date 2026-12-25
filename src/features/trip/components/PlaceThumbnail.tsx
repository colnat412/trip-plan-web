'use client';

import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useEffect, useState, type ReactNode } from 'react';

interface Photo {
  title: string;
  src: string;
  author: string;
  source: string;
  license: string;
  licenseUrl: string;
}

export function usePlacePhotos(titles: string[], destination: string) {
  const names = [...new Set(titles.filter(t => t?.trim() && t.length <= 120 && !/[|:\p{Cc}]/u.test(t)))];
  const key = names.length && destination.trim() ? JSON.stringify({ titles: names, destination }) : '';
  const [result, setResult] = useState<{ key: string; photos: Photo[] }>();
  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      const { titles, destination } = JSON.parse(key);
      const photos: Photo[] = [];
      for (let i = 0; i < titles.length; i += 20) {
        try {
          const response = await fetch('/api/maps/photos', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            signal: controller.signal, body: JSON.stringify({ titles: titles.slice(i, i + 20), destination }),
          });
          if (!response.ok) continue;
          photos.push(...await response.json());
          if (controller.signal.aborted) return;
          setResult({ key, photos: [...photos] });
        } catch {
          if (controller.signal.aborted) return;
          // A failed batch should not prevent later cards from loading.
        }
      }
    }, 350);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [key]);
  return result?.key === key ? result.photos : [];
}

export function PhotoCredits({ photos }: { photos: Photo[] }) {
  const t = useTranslations('overview.places');
  if (!photos.length) return null;
  return (
    <Box component="details" sx={{ typography: 'caption', color: 'text.secondary', overflowWrap: 'anywhere',
      '& summary': { cursor: 'pointer' }, '& a': { color: 'primary.main' } }}>
      <summary>{t('credits')}</summary>
      {photos.map(photo => (
        <div key={photo.title}>
          <a href={photo.source} target="_blank" rel="noreferrer">{photo.title}</a> · {photo.author} ·{' '}
          <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a>
        </div>
      ))}
    </Box>
  );
}

interface Props {
  src?: string;
  size?: 'wide' | 'cover';
  children?: ReactNode;
}

export default function PlaceThumbnail({ src, size, children }: Props) {
  const [failed, setFailed] = useState<string>();
  return (
    <Box aria-hidden sx={size === 'cover' ? { position: 'absolute', inset: 0, pointerEvents: 'none' } : {
      width: size === 'wide' ? '100%' : 56, height: size === 'wide' ? 88 : 56, flexShrink: 0,
      display: 'grid', placeItems: 'center', overflow: 'hidden',
      color: 'primary.main', bgcolor: 'action.hover', borderRadius: 'var(--app-radius-control)',
    }}>
      {src && failed !== src ? (
        <Box component="img" src={src} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer"
          onError={() => setFailed(src)} sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', minHeight: 0 }} />
      ) : children}
    </Box>
  );
}
