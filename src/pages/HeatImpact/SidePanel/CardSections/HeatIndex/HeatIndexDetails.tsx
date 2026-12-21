/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { Card, CardContent } from '@/components/ui';
import { cn } from '@/lib/utils';
import HeatTrend, { type HeatTrendPoint } from '../HeatTrend/HeatTrend';
import { useSelector } from 'react-redux';
import { selectHeatValuesOnClick } from '@/redux/slices/heatmapSlice';
import { Loader2 } from 'lucide-react';

interface HeatIndexDetailsProps {
  data: any;
  loading: boolean;
  isMobile: boolean;
  children?: React.ReactNode;
}

function getLast7DaysData(data: HeatTrendPoint[]): HeatTrendPoint[] {
  return [...data]
    .sort(
      (a, b) =>
        new Date(a.date_time).getTime() - new Date(b.date_time).getTime()
    )
    .slice(-7);
}

export function HeatIndexDetails({
  loading,
  data,
  isMobile,
}: HeatIndexDetailsProps) {
  const heatIndexDetails = useSelector(selectHeatValuesOnClick);

  // ⛔ No data yet (before first click)
  if (!heatIndexDetails?.pixelValues?.length) {
    return null;
  }

  // Generate dynamic 7-day trend
  const heatTrendData = getLast7DaysData(data);

  return (
    <Card
      className={cn(
        'bg-[#FDFBF6] dark:bg-muted/40 p-0 rounded-sm',
        isMobile ? 'w-full min-h-30' : 'w-[70%]'
      )}
    >
      <CardContent className="flex h-full items-center justify-center p-4">
        {loading ? (
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        ) : (
          <HeatTrend data={heatTrendData} chart="reusable" showHeader={true} />
        )}
      </CardContent>
    </Card>
  );
}
