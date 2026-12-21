/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import dayjs from 'dayjs';
import { useTheme } from '@/hooks/use-theme';

interface TimeSeriesChartProps {
  yAxisName: string;
  data: [number, number][]; // [[timestamp, value]]
  height?: number;
  type?: 'line' | 'area';
}

/* Tooltip */

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-md border shadow-md p-3 bg-background border-border">
      <div className="text-xs font-mono text-muted-foreground">
        {dayjs(label).format('DD-MM-YYYY')}
      </div>
      <div className="mt-1 text-sm font-mono text-foreground">
        {payload[0].value.toFixed(2)}
      </div>
    </div>
  );
};

/* Component */

const TimeSeriesChart: React.FC<TimeSeriesChartProps> = ({
  data,
  height = 250,
  type = 'line',
}) => {
  const transformedData = data.map(([ts, value]) => ({ ts, value }));
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const ChartComponent = type === 'area' ? AreaChart : LineChart;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ChartComponent data={transformedData}>
        <XAxis
          dataKey="ts"
          type="number"
          domain={['dataMin', 'dataMax']}
          tickFormatter={(ts) => dayjs(ts).format('DD-MM-YYYY')}
          tick={{
            fontSize: 12,
            fontFamily: 'JetBrains Mono, monospace',
            fill: isDark ? '#A1A1AA' : '#525252',
          }}
          axisLine={{
            stroke: isDark ? '#3F3F46' : '#E5E7EB',
          }}
          tickLine={{
            stroke: isDark ? '#3F3F46' : '#E5E7EB',
          }}
        />

        <Tooltip
          content={<CustomTooltip />}
          cursor={{
            stroke: isDark ? '#525252' : '#D4D4D8',
            strokeDasharray: '3 3',
          }}
        />

        {type === 'area' ? (
          <Area
            type="monotone"
            dataKey="value"
            stroke="#C47B55"
            strokeWidth={2}
            fill="#C47B55"
            fillOpacity={0.2}
            dot={false}
            activeDot={false}
          />
        ) : (
          <Line
            type="monotone"
            dataKey="value"
            stroke="#C47B55"
            strokeWidth={2}
            dot={false}
            activeDot={false}
          />
        )}
      </ChartComponent>
    </ResponsiveContainer>
  );
};

export default TimeSeriesChart;
