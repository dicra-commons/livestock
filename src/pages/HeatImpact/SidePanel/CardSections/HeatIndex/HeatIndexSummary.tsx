'use client';

import { Card, CardContent } from '@/components/ui';
import { cn } from '@/lib/utils';
import { type HeatAlertData } from '../../alertConfig';

interface HeatIndexSummaryProps {
  temperature: number;
  alert: HeatAlertData;
  ringSize: string;
  ringBorder: string;
  tempText: string;
  isMobile: boolean;
}

export function HeatIndexSummary({
  temperature,
  alert,
  ringSize,
  ringBorder,
  tempText,
  isMobile,
}: HeatIndexSummaryProps) {
  return (
    <Card
      className={cn(
        'bg-[#FDFBF6] dark:bg-muted/40 p-0 rounded-sm',
        isMobile ? 'w-full' : 'w-[30%]'
      )}
    >
      <CardContent className="flex h-full flex-col items-center justify-center gap-2 p-3">
        {/* Ring */}
        <div
          className={cn(
            'flex items-center justify-center rounded-full',
            ringSize,
            ringBorder,
            alert.ring
          )}
        >
          <div className="flex flex-col items-center leading-none">
            <span className={cn('font-mono font-semibold', tempText)}>
              {temperature.toFixed(2)}
            </span>
            <span className="text-xs sm:text-sm font-medium text-muted-foreground">
              Heat Index
            </span>
          </div>
        </div>

        {/* Alert Label */}
        <span className={cn('text-xs text-center font-semibold', alert.ring)}>
          {alert.label}
        </span>
      </CardContent>
    </Card>
  );
}
