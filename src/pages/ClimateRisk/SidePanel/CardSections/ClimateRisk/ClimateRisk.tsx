'use client';

import { Fragment, useEffect, useMemo, useState } from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

/* Types */

interface RankingItem {
  name: string;
  rank: number;
  uid: string;
}

interface RegionRank {
  rank: number;
  total_regions?: number;
}

interface ColorStop {
  min: number;
  max: number;
  color: string;
}

interface ClimateRiskProps {
  rankingIndex: RankingItem[];
  regionRank: RegionRank;
}

/* Constants */

const colorPalette = [
  '#FFFFFF',
  '#F3E3E3',
  '#E2C0C0',
  '#D6A5A5',
  '#CA8C8C',
  '#B35858',
  '#A73E3E',
  '#9A2222',
  '#8D0303',
];

/* Helpers */

function getOrdinalSuffix(num: number) {
  const j = num % 10;
  const k = num % 100;
  if (j === 1 && k !== 11) return 'st';
  if (j === 2 && k !== 12) return 'nd';
  if (j === 3 && k !== 13) return 'rd';
  return 'th';
}

/* Component */

export function ClimateRisk({ rankingIndex, regionRank }: ClimateRiskProps) {
  const [colorScale, setColorScale] = useState<ColorStop[]>([]);
  const [loadingColors, setLoadingColors] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);

  const totalRegions = rankingIndex.length;

  /* Marker Position */

  const markerPercent = useMemo(() => {
    if (!regionRank.rank || !totalRegions) return 0;
    return ((regionRank.rank - 1) / (totalRegions - 1)) * 100;
  }, [regionRank.rank, totalRegions]);

  /* Color Scale Computation */

  useEffect(() => {
    if (!rankingIndex || rankingIndex.length === 0) return;

    setLoadingColors(true);

    const maxRank = rankingIndex.length;
    const minRank = 1;
    const bucketCount = colorPalette.length;
    const bucketSize = (maxRank - minRank + 1) / bucketCount;

    const computedScale: ColorStop[] = [];

    for (let i = 0; i < bucketCount; i++) {
      const min = Math.round(minRank + i * bucketSize);
      const max = Math.round(minRank + (i + 1) * bucketSize - 1);

      computedScale.push({
        min: Math.max(min, minRank),
        max: Math.min(max, maxRank),
        color: colorPalette[i],
      });
    }

    setColorScale(computedScale);
    setLoadingColors(false);
  }, [rankingIndex]);

  /* Render */

  return (
    <Fragment>
      {/* HEADER + MAIN RANK */}
      <div className="flex items-center justify-between w-full">
        <span
          className="text-primary font-inter"
          style={{
            fontSize: '16px',
            fontWeight: 400,
            lineHeight: '100%',
          }}
        >
          Climate Risk Score
        </span>

        <div className="flex flex-col items-end leading-none">
          <div className="flex items-baseline gap-1 leading-none">
            <span
              className="font-mono font-semibold text-[#E5872F]"
              style={{ fontSize: '30.39px', lineHeight: '100%' }}
            >
              {regionRank.rank}
            </span>

            <span
              className="font-mono font-medium text-foreground"
              style={{ fontSize: '30.39px', lineHeight: '100%' }}
            >
              {getOrdinalSuffix(regionRank.rank)}
            </span>

            <span
              className="font-mono font-medium text-foreground"
              style={{ fontSize: '16px', lineHeight: '100%' }}
            >
              /
            </span>

            <span
              className="font-mono font-medium text-foreground"
              style={{ fontSize: '16px', lineHeight: '100%' }}
            >
              {totalRegions}
            </span>
          </div>
        </div>
      </div>

      {/* COLOR SCALE */}
      {loadingColors ? (
        <div className="w-full flex justify-center py-4">
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: '50%',
              border: '2px solid #C47B55',
              borderTopColor: 'transparent',
              animation: 'climate-spin 0.85s linear infinite',
            }}
          />
          <style>{`@keyframes climate-spin{to{transform:rotate(360deg)}}`}</style>
        </div>
      ) : (
        <Fragment>
          <TooltipProvider delayDuration={100}>
            <Tooltip open={tooltipOpen}>
              <div
                className="relative w-full h-5 rounded-full overflow-hidden flex cursor-pointer"
                onMouseEnter={() => setTooltipOpen(true)}
                onMouseLeave={() => setTooltipOpen(false)}
              >
                {colorScale.map((stop, i) => {
                  const widthPercent =
                    ((stop.max - stop.min + 1) / rankingIndex.length) * 100;

                  return (
                    <div
                      key={i}
                      className="h-full"
                      style={{
                        width: `${widthPercent}%`,
                        backgroundColor: stop.color,
                      }}
                    />
                  );
                })}

                {/* Marker */}
                <TooltipTrigger asChild>
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-black"
                    style={{
                      left: `${Math.min(Math.max(markerPercent, 0), 100)}%`,
                    }}
                  />
                </TooltipTrigger>
              </div>

              <TooltipContent side="top" align="center">
                <span className="text-sm font-medium">
                  Rank : {regionRank.rank}
                </span>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {/* Min / Max Labels */}
          <div className="font-mono flex justify-between text-xs text-foreground mt-[-4%]">
            <span>{colorScale[0]?.min ?? ''}</span>
            <span>{colorScale[colorScale.length - 1]?.max ?? ''}</span>
          </div>
        </Fragment>
      )}
    </Fragment>
  );
}
