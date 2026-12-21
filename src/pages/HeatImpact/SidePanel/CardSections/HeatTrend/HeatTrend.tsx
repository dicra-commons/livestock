'use client';

import React, { useEffect, useMemo } from 'react';
import dayjs from 'dayjs';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/use-theme';

import ReusableChart from '@/components/CustomCharts/ReusableChart';
import TimeSeriesApexChart from '@/components/CustomCharts/TimeSeriesApexChart';
import { Tag } from '@/components/ui';

/* Types */

export type HeatTrendChartType = 'reusable' | 'timeseries';

export interface HeatTrendPoint {
  date_time: string;
  value: number;
}

interface HeatTrendProps {
  data: HeatTrendPoint[];
  chart?: HeatTrendChartType;
  title?: string;
  showHeader?: boolean;
  trendDateRange?: {
    start_date?: string;
    end_date?: string;
  };
  setTrendDateRange?: (range: { start_date: string; end_date: string }) => void;
}

type TimeRange = '1M' | '3M' | '6M';

interface TimeRangeOption {
  value: TimeRange;
  label: string;
  months: number;
}

const timeRangeOptions: TimeRangeOption[] = [
  { value: '1M', label: '1 month', months: 1 },
  { value: '3M', label: '3 months', months: 3 },
  { value: '6M', label: '6 months', months: 6 },
];

/* Component */

const HeatTrend: React.FC<HeatTrendProps> = ({
  data,
  chart = 'reusable',
  title = 'Heat Trend',
  showHeader = true,
  trendDateRange,
  setTrendDateRange,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  /* Derive Selected Range */

  const derivedRange = useMemo<TimeRange>(() => {
    if (!trendDateRange?.start_date || !trendDateRange?.end_date) {
      return '1M';
    }

    const start = dayjs(trendDateRange.start_date);
    const end = dayjs(trendDateRange.end_date);

    const diffInMonths = end.diff(start, 'month', true);

    if (diffInMonths <= 1.1) return '1M';
    if (diffInMonths <= 3.1) return '3M';
    return '6M';
  }, [trendDateRange?.start_date, trendDateRange?.end_date]);

  /* Time Range Logic */

  const applyTimeRange = (range: TimeRange) => {
    const selected = timeRangeOptions.find((opt) => opt.value === range);
    if (!selected) return;

    const end_date = dayjs(); // historical to today
    const start_date = end_date.subtract(selected.months, 'month');

    setTrendDateRange?.({
      start_date: start_date.format('YYYY-MM-DD'),
      end_date: end_date.format('YYYY-MM-DD'),
    });
  };

  /* Init Default (1M only if empty) */

  useEffect(() => {
    if (!trendDateRange?.start_date || !trendDateRange?.end_date) {
      applyTimeRange('1M');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trendDateRange?.start_date, trendDateRange?.end_date]);

  /* Normalized Data */

  const chartData = useMemo(
    () =>
      data.map((d) => ({
        time: dayjs(d.date_time).format('DD MMM'),
        timestamp: d.date_time,
        value: d.value,
      })),
    [data],
  );

  /* Trend Logic */

  function getTrendLabel(data: { value: number }[]) {
    if (data.length < 2) return 'Stable';

    const mid = Math.floor(data.length / 2);

    const firstHalfAvg =
      data.slice(0, mid).reduce((s, d) => s + d.value, 0) / mid;

    const secondHalfAvg =
      data.slice(mid).reduce((s, d) => s + d.value, 0) / (data.length - mid);

    const delta = secondHalfAvg - firstHalfAvg;
    const THRESHOLD = 0.5;

    if (delta > THRESHOLD) return 'Rising';
    if (delta < -THRESHOLD) return 'Declining';
    return 'Stable';
  }

  const trendLabel = getTrendLabel(chartData);
  const isRising = trendLabel === 'Rising';
  const isFalling = trendLabel === 'Declining';

  /* Theme Colors */

  const barColor = isDark ? '#E3A889' : '#C47B55';

  const trendColor = cn(
    isRising && (isDark ? 'text-emerald-400' : 'text-emerald-600'),
    isFalling && (isDark ? 'text-rose-400' : 'text-rose-600'),
    !isRising && !isFalling && 'text-muted-foreground',
  );

  /* Empty State */

  if (!data || data.length === 0) {
    return (
      <div className="flex w-full flex-col items-center justify-center py-6">
        {showHeader && (
          <span className="text-sm font-medium text-muted-foreground">
            {title}
          </span>
        )}
        <span className="mt-2 text-sm text-muted-foreground">
          No data available
        </span>
      </div>
    );
  }

  /* Render */

  return (
    <div className="flex w-full flex-col gap-2">
      {showHeader && (
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">
            {title}
          </span>
          <span className={cn('text-xs font-medium uppercase', trendColor)}>
            {trendLabel}
          </span>
        </div>
      )}

      <div className="w-full">
        {/* Reusable (Bar) */}
        {chart === 'reusable' && (
          <ReusableChart
            data={chartData}
            chartType="composed"
            xKey="time"
            height={120}
            showYAxis={false}
            showTooltip
            series={[
              {
                key: 'value',
                name: 'Heat',
                type: 'bar',
                color: barColor,
                strokeWidth: 1,
                dot: false,
              },
            ]}
            margin={{ top: 8, right: 0, left: 0, bottom: 0 }}
          />
        )}

        {/* Time Series */}
        {chart === 'timeseries' && (
          <div className="flex flex-col p-2">
            <div className="flex justify-around items-center mb-3">
              {timeRangeOptions.map((option) => {
                const isActive = derivedRange === option.value;

                return (
                  <button
                    key={option.value}
                    onClick={() => applyTimeRange(option.value)}
                    className="focus:outline-none font-mono text-sm"
                  >
                    <Tag
                      selected={isActive}
                      className={cn(
                        'transition-colors',
                        isActive ? 'text-foreground' : 'text-muted-foreground',
                      )}
                    >
                      {option.label}
                    </Tag>
                  </button>
                );
              })}
            </div>

            <TimeSeriesApexChart
              data={chartData.map((d) => [
                new Date(d.timestamp).getTime(),
                d.value,
              ])}
              yAxisName="Heat"
              type="line"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default HeatTrend;
