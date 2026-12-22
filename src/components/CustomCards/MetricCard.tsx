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
        'p-3 md:p-4 rounded-sm bg-[#C47B55]/10 dark:bg-[#C47B55]/20 border-none',
        className,
      )}
    >
      <div className="flex flex-col gap-1.5 md:gap-2">
        {/* Row 1: Icon + Label */}
        <div className="flex items-center gap-1.5 md:gap-2">
          {icon ? (
            <span className="shrink-0 inline-flex [&>svg]:h-[22px] [&>svg]:w-[22px] md:[&>svg]:h-[30px] md:[&>svg]:w-[30px]">
              <SvgIcon src={icon} size={30} />
            </span>
          ) : null}

          <span
            className={cn(
              // Label styles
              'ml-0.5 md:ml-1 font-medium text-[12px] md:text-[16px] leading-tight md:leading-[100%] tracking-normal',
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
            'ml-0.5 md:ml-1 font-semibold text-[18px] sm:text-[22px] md:text-[28px] leading-snug md:leading-[34.49px] tracking-[-0.5px] md:tracking-[-0.65px] font-mono break-words',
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
