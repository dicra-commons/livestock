'use client';

import * as React from 'react';
import {
  PieChart,
  Pie,
  Sector,
  Tooltip,
  ResponsiveContainer,
  Cell,
  type PieSectorDataItem,
} from 'recharts';

/* Types */

export interface PieStatItem {
  label: string;
  value: number;
}

interface PieMetricChartProps {
  data: PieStatItem[];
  isAnimationActive?: boolean;
}

/* Color Palette */

const colorPalette = [
  '#C9CCD6', // ONLY for zero values
  '#F3E3E3',
  '#E2C0C0',
  '#D6A5A5',
  '#CA8C8C',
  '#B35858',
  '#A73E3E',
  '#9A2222',
  '#8D0303',
];

/* Active Shape Renderer */

const renderActiveShape = (props: PieSectorDataItem) => {
  const {
    cx = 0,
    cy = 0,
    midAngle = 0,
    innerRadius = 0,
    outerRadius = 0,
    startAngle,
    endAngle,
    fill,
    payload,
    percent = 0,
  } = props;

  const RADIAN = Math.PI / 180;
  const sin = Math.sin(-RADIAN * midAngle);
  const cos = Math.cos(-RADIAN * midAngle);

  const sx = cx + (outerRadius + 6) * cos;
  const sy = cy + (outerRadius + 6) * sin;
  const mx = cx + (outerRadius + 18) * cos;
  const my = cy + (outerRadius + 18) * sin;
  const ex = mx + (cos >= 0 ? 1 : -1) * 12;
  const ey = my;
  const textAnchor = cos >= 0 ? 'start' : 'end';

  return (
    <g>
      <Sector
        {...{ cx, cy, innerRadius, outerRadius, startAngle, endAngle }}
        fill={fill}
      />
      <Sector
        {...{ cx, cy, startAngle, endAngle }}
        innerRadius={outerRadius + 2}
        outerRadius={outerRadius + 6}
        fill={fill}
      />

      <path
        d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`}
        stroke={fill}
        fill="none"
      />
      <circle cx={ex} cy={ey} r={3} fill={fill} />

      <text
        x={ex + (cos >= 0 ? 6 : -6)}
        y={ey}
        textAnchor={textAnchor}
        className="fill-foreground text-[12px] font-medium"
      >
        {payload?.name}
      </text>
      <text
        x={ex + (cos >= 0 ? 6 : -6)}
        y={ey}
        dy={14}
        textAnchor={textAnchor}
        className="fill-muted-foreground text-[12px]"
      >
        {(percent * 100).toFixed(1)}%
      </text>
    </g>
  );
};

/* Component */

export const PieMetricChart: React.FC<PieMetricChartProps> = ({
  data,
  isAnimationActive = true,
}) => {
  //   const [activeIndex, setActiveIndex] = React.useState<number>();

  const chartData = React.useMemo(
    () => data.map((item) => ({ name: item.label, value: item.value })),
    [data]
  );

  const dominant = React.useMemo(() => {
    return chartData.reduce(
      (max, item) => (item.value > max.value ? item : max),
      chartData[0]
    );
  }, [chartData]);

  if (!chartData.length) return null;

  let nonZeroColorIndex = 1;
  const getSliceColor = (value: number) => {
    if (value === 0) return colorPalette[0];
    return colorPalette[nonZeroColorIndex++ % colorPalette.length];
  };

  return (
    <div className="flex w-full flex-col sm:flex-row">
      {/* Chart */}
      <div className="flex w-full sm:w-1/2 items-center justify-center overflow-visible">
        <div className="relative w-full aspect-square overflow-visible min-h-20">
          {/* Center Text */}
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center text-center gap-1">
            <span className="text-[16px] font-medium leading-none">
              Dominant
            </span>
            <span className="text-[28px] font-semibold leading-[34.49px] tracking-[-0.65px]">
              {dominant?.name}
            </span>
          </div>

          {/* Chart Layer */}
          <div className="relative z-20 h-full w-full overflow-visible">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius="52%"
                  outerRadius="88%"
                  activeShape={renderActiveShape}
                  isAnimationActive={isAnimationActive}
                >
                  {chartData.map((item, index) => (
                    <Cell key={index} fill={getSliceColor(item.value)} />
                  ))}
                </Pie>
                <Tooltip content={() => null} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex w-full sm:w-1/2 flex-col justify-center gap-4 px-4">
        {chartData.map((item) => {
          const total = chartData.reduce((a, b) => a + b.value, 0);
          const percent = total ? (item.value / total) * 100 : 0;

          return (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="h-6.25 w-6.25 rounded-full"
                  style={{ backgroundColor: getSliceColor(item.value) }}
                />
                <span className="text-[16px] font-medium leading-none">
                  {item.name}
                </span>
              </div>

              <span className="text-[16px] font-bold leading-none">
                {percent.toFixed(1)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
