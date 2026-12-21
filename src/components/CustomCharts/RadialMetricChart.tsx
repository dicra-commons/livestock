/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import * as React from 'react';
import {
  RadialBarChart,
  RadialBar,
  Legend,
  ResponsiveContainer,
} from 'recharts';

/* Types */

export interface RawMetric {
  type: string;
  label: string;
  value: number;
  max?: number;
  min?: number;
  unit?: string;
}

export interface RawMetricGroup {
  time: string;
  info: RawMetric[];
}

interface RadialMetricChartProps {
  data: RawMetricGroup[];
  maxValueOverride?: number;
}

/* Utils */

const DEFAULT_COLORS = [
  '#8884d8',
  '#83a6ed',
  '#8dd1e1',
  '#82ca9d',
  '#a4de6c',
  '#d0ed57',
  '#ffc658',
];

function normalizeValue(value: number, max: number) {
  if (!max) return 0;
  return Number(((value / max) * 100).toFixed(2));
}

/* Label */

const RadialLabel = ({ payload, x, y }: any) => {
  if (!payload) return null;

  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="middle"
      fontSize={12}
      className="fill-foreground"
    >
      {`${payload.rawValue}${payload.unit}`}
    </text>
  );
};

/* Component */

export const RadialMetricChart: React.FC<RadialMetricChartProps> = ({
  data,
  maxValueOverride,
}) => {
  const latest = data?.[data.length - 1];

  const chartData = React.useMemo(() => {
    if (!latest?.info?.length) return [];

    const values = latest.info
      .map((item) => item.max ?? item.value)
      .filter((v): v is number => typeof v === 'number');

    const globalMax =
      maxValueOverride ?? (values.length ? Math.max(...values) : 100);

    return latest.info.map((item, index) => ({
      name: item.label,
      value: normalizeValue(item.value, item.max ?? globalMax),
      rawValue: item.value,
      unit: item.unit ?? '',
      fill: DEFAULT_COLORS[index % DEFAULT_COLORS.length],
    }));
  }, [latest, maxValueOverride]);

  if (!chartData.length) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        No data available
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          cx="30%"
          cy="50%"
          innerRadius="20%"
          outerRadius="90%"
          barSize={14}
          data={chartData}
        >
          <RadialBar
            dataKey="value"
            background
            label={{
              position: 'insideStart',
              content: <RadialLabel />,
            }}
          />

          <Legend
            iconSize={10}
            layout="vertical"
            verticalAlign="middle"
            wrapperStyle={{
              right: 0,
              top: '50%',
              transform: 'translateY(-50%)',
              lineHeight: '24px',
            }}
          />
        </RadialBarChart>
      </ResponsiveContainer>
    </div>
  );
};
