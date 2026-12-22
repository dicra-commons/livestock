'use client';

import { Badge } from '@/components/ui';
import { cn } from '@/lib/utils';
import { type HeatAlertData } from './alertConfig';

interface SidePanelHeaderProps {
  title: string;
  updatedAt?: string;
  alert?: HeatAlertData;
}

const formatTitleCase = (value: string): string => {
  if (!value) return '';

  return value
    .toLowerCase()
    .split(' ')
    .map((word) => {
      // Handle comma-separated words like "Dharwad,"
      return word
        .split(',')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(',');
    })
    .join(' ');
};

export function SidePanelHeader({
  title,
  updatedAt,
  alert,
}: SidePanelHeaderProps) {
  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex flex-col gap-1.5 md:gap-3">
        <h1 className="pr-7 md:pr-0 text-[18px] sm:text-[25.1px] font-semibold leading-tight md:leading-none">
          {formatTitleCase(title)}
        </h1>

        <span className="text-[12px] sm:text-[14px] font-medium text-muted-foreground">
          <span className="font-semibold">Source :</span> 20th Livestock Census
        </span>
        {updatedAt && (
          <span className="text-[14px] sm:text-[16.14px] font-medium text-muted-foreground">
            {updatedAt}
          </span>
        )}
      </div>

      {alert && (
        <Badge
          className={cn(
            'px-3 py-1 text-xs font-semibold tracking-wide',
            alert.badge,
          )}
        >
          {alert.label}
        </Badge>
      )}
    </div>
  );
}
