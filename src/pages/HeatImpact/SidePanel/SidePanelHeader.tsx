/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { selectHeatValuesOnClick } from '@/redux/slices/heatmapSlice';
import { MapPin } from 'lucide-react';
import { useSelector } from 'react-redux';

import { OSMRegionName } from './OSMRegionName';

interface SidePanelHeaderProps {
  title: string;
}

const formatNum = (v: any) => (isNaN(Number(v)) ? '--' : Number(v).toFixed(2));

export function SidePanelHeader({ title }: SidePanelHeaderProps) {
  const { coordinates } = useSelector(selectHeatValuesOnClick) ?? {};

  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex flex-col gap-2">
        <OSMRegionName
          lat={coordinates?.lat}
          lng={coordinates?.lng}
          fallbackName={title}
        />
        <span className="text-[14px] sm:text-[16.14px] font-medium text-muted-foreground">
          {coordinates?.lat != null && coordinates?.lng != null && (
            <div className="flex items-center gap-2 mt-2 text-sm">
              <MapPin size={14} />
              <span className="font-mono">
                {formatNum(coordinates?.lat)}, {formatNum(coordinates?.lng)}
              </span>
            </div>
          )}
        </span>
      </div>

      {/* <Badge
        className={cn(
          'px-3 py-1 text-xs font-semibold tracking-wide',
          alert.badge
        )}
      >
        {alert.label}
      </Badge> */}
    </div>
  );
}
