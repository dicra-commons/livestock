/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Tooltip,
} from 'recharts';

/* Types */

interface InfoItem {
  type: string;
  label: string;
  value: number;
  min?: number;
  max?: number;
  unit?: string;
}

interface TimeSeriesItem {
  time: string;
  info: InfoItem[];
}

interface CustomRadarChartProps {
  data: TimeSeriesItem[];
  isAnimationActive?: boolean;
}

/* Data Transformer */

function transformToRadarReferenceFormat(data: TimeSeriesItem[]) {
  if (!data.length) return [];

  const parameters = data[0].info.map((i) => i.label);

  return parameters.map((parameter) => {
    const row: Record<string, number | string> = {
      parameters: parameter,
    };

    data.forEach((entry, index) => {
      const info = entry.info.find((i) => i.label === parameter);
      if (!info) return;

      const min = info.min ?? 0;
      const max = info.max ?? info.value ?? 1;

      const value =
        max !== min ? ((info.value - min) / (max - min)) * 100 : 100;

      const key = String.fromCharCode(65 + index);
      row[key] = Number(value.toFixed(2));
    });

    return row;
  });
}

/* Colors */

const RADAR_COLORS = ['#C47B55', '#3B82F6', '#10B981', '#A855F7'];

/* Component */

export function CustomRadarChart({
  data,
  isAnimationActive = true,
}: CustomRadarChartProps) {
  const radarData = transformToRadarReferenceFormat(data);

  if (!radarData.length) return null;

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      {/* Chart */}
      <RadarChart
        data={radarData}
        style={{
          width: '100%',
          maxWidth: '500px',
          aspectRatio: 1,
        }}
        margin={{ top: 16, right: 16, bottom: 16, left: 16 }}
      >
        <PolarGrid />

        <PolarAngleAxis dataKey="parameters" tick={{ fontSize: 12 }} />

        <PolarRadiusAxis domain={[0, 100]} />

        <Tooltip
          formatter={(value: any, name: any) => [`${value}%`, name]}
          labelFormatter={(label) => `Parameter: ${label}`}
        />

        {data.map((entry, index) => {
          const key = String.fromCharCode(65 + index);
          const color = RADAR_COLORS[index % RADAR_COLORS.length];

          return (
            <Radar
              key={entry.time}
              name={entry.time}
              dataKey={key}
              stroke={color}
              fill={color}
              fillOpacity={0.6}
              isAnimationActive={isAnimationActive}
            />
          );
        })}
      </RadarChart>

      {/* Legend (NEW ROW) */}
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
        {data.map((entry, index) => {
          const color = RADAR_COLORS[index % RADAR_COLORS.length];

          return (
            <div
              key={entry.time}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <span
                className="h-3 w-3 rounded-sm"
                style={{ backgroundColor: color }}
              />
              <span>{entry.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
