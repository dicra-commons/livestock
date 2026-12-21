/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import React, { useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import dayjs from 'dayjs';
import { useTheme } from '@/hooks/use-theme';
import ReactDOMServer from 'react-dom/server';

interface TimeSeriesApexChartProps {
  yAxisName: string;
  data: [number, number][];
  height?: number;
  showXAxis?: boolean;
  showYAxis?: boolean;
  type?: 'line' | 'area'; // NEW
}

interface ChartTooltipProps {
  ts: number | string;
  value: number;
}

const ChartTooltip: React.FC<ChartTooltipProps> = ({ ts, value }) => {
  return (
    <div
      className="
        rounded-md p-2
        bg-white/35 dark:bg-[#7A7A7A]/80
        border-none
        shadow-[0_10px_30px_rgba(0,0,0,0.18)]
        dark:shadow-[0_8px_25px_rgba(0,0,0,0.35)]
        backdrop-blur-2xl
        flex flex-col
        text-sm
      "
    >
      <div className="text-xs font-mono tracking-wide text-muted-foreground">
        {dayjs(ts).format('DD MMM YYYY')}
      </div>

      <div className="mt-1 font-mono font-medium text-foreground">
        {Number(value).toFixed(2)}
      </div>
    </div>
  );
};

const TimeSeriesApexChart: React.FC<TimeSeriesApexChartProps> = ({
  data,
  height = 250,
  showXAxis = true,
  showYAxis = true,
  type = 'area', // DEFAULT = AREA
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const series = useMemo(
    () => [
      {
        name: 'value',
        data,
      },
    ],
    [data]
  );

  const options: ApexCharts.ApexOptions = useMemo(
    () => ({
      chart: {
        type: 'area',
        stacked: false,
        height,
        width: '100%',
        background: 'transparent',
        zoom: {
          type: 'x',
          enabled: true,
          autoScaleYaxis: true,
        },
        toolbar: {
          show: false,
          autoSelected: 'zoom',
        },
        animations: {
          enabled: false,
        },
      },

      legend: { show: false },

      dataLabels: {
        enabled: false,
      },

      markers: {
        size: 0, // critical for stock-like behavior
      },

      stroke: {
        curve: 'monotoneCubic',
        width: 2,
        colors: ['#C47B55'],
      },

      fill:
        type === 'area'
          ? {
              type: 'gradient',
              gradient: {
                shadeIntensity: 0.4,
                opacityFrom: 0.35,
                opacityTo: 0.05,
                stops: [0, 90, 100],
              },
            }
          : { opacity: 1 },

      colors: ['#C47B55'],

      grid: {
        show: false,
        padding: { top: 0, bottom: 0, left: 12, right: 12 },
      },

      xaxis: {
        type: 'datetime',

        labels: {
          show: showXAxis,
          hideOverlappingLabels: true,
          datetimeUTC: false,
          datetimeFormatter: {
            year: 'yyyy',
            month: "MMM 'yy",
            day: 'dd MMM',
            hour: 'HH:mm',
          },
          style: {
            fontSize: '11px',
            fontFamily: 'JetBrains Mono, monospace',
            fontWeight: 500,
            colors: isDark ? '#A1A1AA' : '#525252',
          },
        },

        axisBorder: {
          show: showXAxis,
          color: isDark ? '#3F3F46' : '#E5E7EB',
        },

        axisTicks: {
          show: showXAxis,
          color: isDark ? '#3F3F46' : '#E5E7EB',
        },

        tooltip: {
          enabled: false,
        },
      },

      yaxis: {
        show: showYAxis,
        labels: {
          formatter: (val) => val.toFixed(0),
          offsetX: -10,
          style: {
            fontSize: '12px',
            fontFamily: 'JetBrains Mono, monospace',
            fontWeight: 500,
            colors: isDark ? '#A1A1AA' : '#525252',
          },
        },
      },

      tooltip: {
        shared: false, // matches reference
        followCursor: true,
        custom: ({ series, seriesIndex, dataPointIndex, w }) => {
          const ts = w.globals.seriesX[seriesIndex][dataPointIndex];
          const value = series[seriesIndex][dataPointIndex];
          if (ts == null || value == null) return '';
          return ReactDOMServer.renderToString(
            <ChartTooltip ts={ts} value={value} />
          );
        },
      },
    }),
    [height, isDark, showXAxis, showYAxis]
  );

  return (
    <div className="w-full h-full overflow-visible" style={{ height }}>
      <ReactApexChart
        options={options}
        series={series}
        type={type}
        height="100%"
        width="100%"
      />
    </div>
  );
};

export default TimeSeriesApexChart;
