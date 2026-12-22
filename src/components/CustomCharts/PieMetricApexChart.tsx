'use client';

import * as React from 'react';
import ReactApexChart from 'react-apexcharts';

/* Types */

export interface PieStatItem {
  label: string;
  value: number;
}

interface PieMetricChartProps {
  data: PieStatItem[];
}

/* Color Palette */

// const colorPalette = [
//   '#F3E3E3',
//   '#E2C0C0',
//   '#D6A5A5',
//   '#CA8C8C',
//   '#B35858',
//   '#A73E3E',
//   '#9A2222',
//   '#8D0303',
// ];

const colorPalette = [
  '#8A52C1', // darker purple
  '#A3B85A', // darker olive green
  '#5C9EDC', // darker blue
  '#CC6B99', // darker pink
  '#3A7F7A', // deep teal
  '#D77A3E', // darker orange
  '#7B6EA0', // muted violet

  '#4F8A5B', // deep muted green
  '#9A5C3B', // earthy brown-orange
  '#4E6F8E', // steel blue / slate blue
];

/* Component */

export const PieMetricApexChart: React.FC<PieMetricChartProps> = ({ data }) => {
  /* Sort data by value to ensure dominant slices get stronger colors */
  const sortedData = React.useMemo(
    () => [...data].sort((a, b) => b.value - a.value),
    [data],
  );

  const series = sortedData.map((d) => d.value);
  const labels = sortedData.map((d) => d.label);

  const dominant = sortedData[0];

  const colors = React.useMemo(
    () => sortedData.map((_, i) => colorPalette[i % colorPalette.length]),
    [sortedData],
  );

  const options: ApexCharts.ApexOptions = {
    chart: {
      type: 'donut',
      toolbar: { show: false },
    },

    labels,
    colors,

    /* Wedge separation */
    stroke: {
      width: 2,
      colors: ['#ffffff'],
    },

    legend: { show: false },

    tooltip: {
      enabled: true,
      custom: ({ seriesIndex }) => {
        const value = series[seriesIndex];

        return `
          <div style="
            padding: 8px 12px;
            border-radius: 8px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.15);
            font-size: 12px;
            text-align: center;
          ">
            <div style="font-weight: 600;">
              ${labels[seriesIndex]}
            </div>
            <div style="font-weight: 700;">
              ${value.toLocaleString()}
            </div>
          </div>
        `;
      },
    },

    dataLabels: {
      enabled: false,
    },

    plotOptions: {
      pie: {
        donut: {
          size: '65%',
        },
        expandOnClick: false,
      },
    },

    /* Subtle hover clarity */
    states: {
      hover: {
        filter: {
          type: 'darken',
        },
      },
      active: {
        filter: { type: 'none' },
      },
    },
  };

  return (
    <div className="flex w-full flex-col gap-3 md:gap-6">
      {/* Chart */}
      <div className="flex w-full items-center justify-center">
        <div className="relative w-full max-w-[240px] md:max-w-75 aspect-square p-2 md:p-4">
          {/* Center Text */}
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center text-center gap-0">
            <span className="text-[12px] md:text-[16px] font-medium leading-none">
              Dominant
            </span>
            <span className="text-[18px] md:text-[26px] font-semibold tracking-[-0.5px] md:tracking-[-0.65px] uppercase">
              {dominant?.label}
            </span>
          </div>

          <ReactApexChart
            options={options}
            series={series}
            type="donut"
            height="100%"
            width="100%"
          />
        </div>
      </div>

      {/* Legend - 1 Column on Mobile, 2 Column Grid on Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 px-3 pb-3 md:px-4 md:pb-4">
        {sortedData
          .filter((item) => item.value > 0)
          .map((item, i) => (
            <div
              key={item.label}
              className="grid grid-cols-[14px_1fr_auto] md:grid-cols-[20px_1fr_auto] items-center gap-2.5 md:gap-3"
            >
              {/* Color Dot */}
              <span
                className="h-3.5 w-3.5 md:h-5 md:w-5 rounded-full"
                style={{ backgroundColor: colors[i] }}
              />

              {/* Label */}
              <span className="text-[13px] md:text-[14px] font-medium leading-none truncate">
                {item.label}
              </span>

              {/* Value */}
              <span className="text-[13px] md:text-[14px] font-bold leading-none text-right pr-0 md:pr-3 font-mono">
                {item.value.toLocaleString()}
              </span>
            </div>
          ))}
      </div>
    </div>
  );
};
