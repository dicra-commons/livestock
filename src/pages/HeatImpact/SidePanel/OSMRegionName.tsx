/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { reverseGeocode } from '@/utils/reverseGeocode';

interface OSMRegionNameProps {
  lat?: number;
  lng?: number;
  fallbackName?: string;
}

export function OSMRegionName({ lat, lng, fallbackName }: OSMRegionNameProps) {
  const [regionName, setRegionName] = useState<string>(fallbackName || '');
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    // If fallbackName is already provided (e.g. search display_name or map click result),
    // do not trigger reverse geocode - display fallbackName directly.
    if (fallbackName) {
      setRegionName(fallbackName);
      setLoading(false);
      return;
    }

    if (lat == null || lng == null || isNaN(lat) || isNaN(lng)) {
      setRegionName('');
      return;
    }

    const controller = new AbortController();

    const fetchRegionName = async () => {
      setLoading(true);
      try {
        const name = await reverseGeocode(
          lat,
          lng,
          controller.signal,
          fallbackName
        );
        setRegionName(name);
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          console.error('Reverse geocoding failed', err);
          setRegionName(fallbackName || `(~${lat.toFixed(4)}, ${lng.toFixed(4)})`);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchRegionName();

    return () => {
      controller.abort();
    };
  }, [lat, lng, fallbackName]);

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium">
        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
        <span className="animate-pulse">Retrieving region...</span>
      </div>
    );
  }

  return (
    <h1 className="text-[22px] sm:text-[25.1px] font-semibold leading-tight break-words">
      {regionName || fallbackName}
    </h1>
  );
}
