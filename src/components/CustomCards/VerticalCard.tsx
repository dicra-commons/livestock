'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

interface VerticalCardProps {
  label?: React.ReactNode;
  icon?: React.ReactNode;
  value?: React.ReactNode;
  className?: string;
}

function formatDayLabel(dateStr: string) {
  const inputDate = new Date(dateStr);
  const today = new Date();

  const isToday =
    inputDate.getFullYear() === today.getFullYear() &&
    inputDate.getMonth() === today.getMonth() &&
    inputDate.getDate() === today.getDate();

  if (isToday) return 'Today';

  return inputDate.toLocaleDateString(undefined, {
    weekday: 'short',
  });
}

const formatDateToDayMonth = (dateStr: string) => {
  const date = new Date(dateStr);

  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
  });
};

export function VerticalCard({ label, value, className }: VerticalCardProps) {
  const dayLabel = typeof label === 'string' ? formatDayLabel(label) : label;
  const isToday = dayLabel === 'Today';

  return (
    <Card
      className={cn(
        // Layout
        'flex h-[95%] w-full min-w-16 max-w-30 rounded-md overflow-hidden mt-2',

        // Base styling - off-white in light mode, proper dark in dark mode
        'bg-slate-50 dark:bg-slate-900/50',
        'text-card-foreground',
        'border border-border/40',
        'shadow-sm',

        // Hover effect with gradient and smooth transitions
        'transition-all duration-300 ease-in-out',
        'hover:border-[#C47B55]',
        'hover:bg-linear-to-b hover:from-[#C47B55]/5 hover:to-[#C47B55]/10',
        'dark:hover:bg-linear-to-b dark:hover:from-[#C47B55]/10 dark:hover:to-[#C47B55]/20',
        'hover:shadow-md',
        'hover:shadow-[#C47B55]/20',
        'hover:-translate-y-0.5',

        className
      )}
    >
      <CardContent
        className={cn(
          'flex h-full flex-col items-center justify-center',
          'p-0 gap-1',
          'relative'
        )}
      >
        {/* Top decorative accent line */}
        {/* <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-[#C47B55]/40 to-transparent" /> */}

        {/* Date in DD MMM format */}
        {label && (
          <div
            className={cn(
              'text-center',
              'font-bold font-mono',
              'text-[12px]',
              'uppercase',
              'tracking-wider',
              'text-[#C47B55] dark:text-[#E89A7B]',
              'w-full',
              'pt-0'
            )}
          >
            {formatDateToDayMonth(label as string)}
          </div>
        )}

        {/* Day label (Today/Mon/Tue etc) */}
        {label && (
          <div
            className={cn(
              'text-center',
              'font-semibold',
              'text-[13px]',
              'leading-tight',
              'w-full pb-3 uppercase',
              isToday
                ? 'text-[#C47B55] dark:text-[#E89A7B] font-bold'
                : 'text-muted-foreground'
            )}
          >
            {dayLabel}
          </div>
        )}

        {/* Value with emphasis */}
        {value && (
          <div
            className={cn(
              'text-center',
              'font-bold font-mono',
              'text-[17px]',
              'leading-tight',
              'text-foreground',
              'w-full',
              'mt-1',
              'drop-shadow-sm'
            )}
          >
            {value}
          </div>
        )}

        {/* Bottom decorative accent */}
        {/* <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 h-0.5 bg-linear-to-r from-transparent via-[#C47B55]/20 to-transparent rounded-full" /> */}
      </CardContent>
    </Card>
  );
}
