'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { SvgIcon } from '../ui/SvgIcon';

interface MetricCardProps {
  label: string;
  value: string | number;
  icon?: string;
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  icon,
  className,
}) => {
  return (
    <Card
      className={cn(
        'p-4 rounded-sm bg-[#C47B55]/10 dark:bg-[#C47B55]/20 border-none',
        className,
      )}
    >
      <div className="flex flex-col gap-2">
        {/* Row 1: Icon + Label */}
        <div className="flex items-center gap-2">
          {icon ? <SvgIcon src={icon} size={30} /> : null}

          <span
            className={cn(
              // Label styles
              'ml-1 font-medium text-[16px] leading-[100%] tracking-normal',
              // Theme-aware color
              'text-muted-foreground',
            )}
          >
            {label}
          </span>
        </div>

        {/* Row 2: Value */}
        <div
          className={cn(
            // Value styles
            'ml-1 font-semibold text-[28px] leading-[34.49px] tracking-[-0.65px] font-mono',
            // Theme-aware primary text
            'text-foreground',
          )}
        >
          {value}
        </div>
      </div>
    </Card>
  );
};
