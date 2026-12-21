'use client';

import { Badge } from '@/components/ui';
import { cn } from '@/lib/utils';
import { type HeatAlertData } from './alertConfig';

interface SidePanelHeaderProps {
  title: string;
  updatedAt: string;
  alert: HeatAlertData;
}

export function SidePanelHeader({
  title,
  updatedAt,
  alert,
}: SidePanelHeaderProps) {
  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex flex-col gap-2">
        <h1 className="text-[22px] sm:text-[25.1px] font-semibold leading-none">
          {title}
        </h1>
        <span className="text-[14px] sm:text-[16.14px] font-medium text-muted-foreground">
          {updatedAt}
        </span>
      </div>

      <Badge
        className={cn(
          'px-3 py-1 text-xs font-semibold tracking-wide',
          alert.badge
        )}
      >
        {alert.label}
      </Badge>
    </div>
  );
}
