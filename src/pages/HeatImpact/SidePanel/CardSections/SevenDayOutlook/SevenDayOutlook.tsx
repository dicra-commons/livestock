'use client';

import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { VerticalCard } from '@/components/CustomCards/VerticalCard';

import HeatImpactActive from '@/assets/image/sidebar-icons/heat-impact-active.svg?raw';

import { SvgIcon } from '@/components/ui/SvgIcon';
import { selectHeatValuesOnClick } from '@/redux/slices/heatmapSlice';
import { useSelector } from 'react-redux';
import { useEffect, useRef, useState, useMemo } from 'react';
import { getTHITrendForecast } from '@/api/ApiService';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui';
import { Info, ChevronLeft, ChevronRight } from 'lucide-react';

/* Types */

interface OutlookInfo {
  type: string;
  label: string;
  value: number;
  unit?: string;
}

interface OutlookDay {
  time: string;
  info: OutlookInfo[];
}

interface SevenDayOutlookProps {
  className?: string;
}

interface DirectionalButtonProps {
  direction: 'left' | 'right';
  onClick: () => void;
  className?: string;
}

/* Helpers */

function WeatherIcon() {
  return <SvgIcon src={HeatImpactActive} size={22} />;
}

function transformToVerticalCardProps(day: OutlookDay) {
  const info = day.info?.[0];
  if (!info || typeof info.value !== 'number') return null;

  return {
    label: day.time,
    value: `${info.value}`,
    icon: <WeatherIcon />,
  };
}

/* UI States */

function CardLoader() {
  return (
    <div className="flex flex-col items-center justify-center w-full py-8 gap-3">
      <div
        style={{
          width: 24,
          height: 24,
          borderRadius: '50%',
          border: '3px solid #d1d5db',
          borderTopColor: '#C47B55',
          animation: 'card-loader-spin 0.9s linear infinite',
        }}
      />
      <p
        style={{
          margin: 0,
          fontSize: '10px',
          fontWeight: 500,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          animation: 'card-loader-pulse 1.8s ease-in-out infinite',
        }}
        className="text-muted-foreground"
      >
        Loading Chart...
      </p>
      <style>{`
        @keyframes card-loader-spin { to { transform: rotate(360deg); } }
        @keyframes card-loader-pulse { 0%,100%{opacity:1} 50%{opacity:0.35} }
      `}</style>
    </div>
  );
}

function NoDataPlaceholder() {
  return (
    <div className="text-sm text-muted-foreground py-6 text-center w-full">
      No forecast data available
    </div>
  );
}

function DirectionalButton({
  direction,
  onClick,
  className,
}: DirectionalButtonProps) {
  const Icon = direction === 'left' ? ChevronLeft : ChevronRight;

  return (
    <button
      onClick={onClick}
      aria-label={`Scroll ${direction}`}
      className={cn(
        'absolute top-1/2 -translate-y-1/2 z-10',

        direction === 'left' ? '-left-3' : '-right-3',

        // Same base styling as card
        'flex items-center justify-center',
        'h-8 w-8 rounded-md overflow-hidden',
        'bg-slate-50 dark:bg-slate-900/50',
        'text-card-foreground',
        'border border-border/40',
        'shadow-sm',

        // Hover effects (exact match)
        'transition-all duration-300 ease-in-out',
        'hover:border-[#C47B55]',
        'hover:bg-linear-to-b hover:from-[#C47B55]/5 hover:to-[#C47B55]/10',
        'dark:hover:bg-linear-to-b dark:hover:from-[#C47B55]/10 dark:hover:to-[#C47B55]/20',
        'hover:shadow-md hover:shadow-[#C47B55]/20 hover:cursor-pointer',

        className,
      )}
    >
      <Icon size={18} />
    </button>
  );
}

/* Component */

export function SevenDayOutlook({ className }: SevenDayOutlookProps) {
  const { coordinates } = useSelector(selectHeatValuesOnClick) ?? {};

  const [trendData, setTrendData] = useState<OutlookDay[]>([]);
  const [loading, setLoading] = useState(false);

  const lastCoordsRef = useRef<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  /* Swipe state refs */
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);


  const fetchTrendData = useRef(
    async (payload: { latitude: number; longitude: number }) => {
      try {
        setLoading(true);
        const res = await getTHITrendForecast(payload);
        const apiData = res?.data;

        if (res?.status === 200 && Array.isArray(apiData)) {
          setTrendData(apiData);
        } else {
          setTrendData([]);
        }
      } catch (err) {
        console.error('THI trend fetch failed', err);
        setTrendData([]);
      } finally {
        setLoading(false);
      }
    },
  );

  /* API trigger                                        */

  useEffect(() => {
    const lat = coordinates?.lat;
    const lng = coordinates?.lng;
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;

    const coordKey = `${lat},${lng}`;
    if (lastCoordsRef.current === coordKey) return;

    lastCoordsRef.current = coordKey;
    fetchTrendData.current({ latitude: lat, longitude: lng });
  }, [coordinates]);

  /* Button scroll                                      */

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;

    el.scrollBy({
      left: direction === 'left' ? -el.clientWidth * 0.5 : el.clientWidth * 0.5,
      behavior: 'smooth',
    });
  };

  /* Swipe / Drag handlers                              */

  const onMouseDown = (e: React.MouseEvent) => {
    const el = scrollRef.current;
    if (!el) return;

    isDraggingRef.current = true;
    startXRef.current = e.pageX - el.offsetLeft;
    scrollLeftRef.current = el.scrollLeft;
    el.classList.add('cursor-grabbing');
  };

  const onMouseLeaveOrUp = () => {
    const el = scrollRef.current;
    if (!el) return;

    isDraggingRef.current = false;
    el.classList.remove('cursor-grabbing');
  };

  const onMouseMove = (e: React.MouseEvent) => {
    const el = scrollRef.current;
    if (!el || !isDraggingRef.current) return;

    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startXRef.current) * 1.2; // scroll speed
    el.scrollLeft = scrollLeftRef.current - walk;
  };

  const onTouchStart = (e: React.TouchEvent) => {
    const el = scrollRef.current;
    if (!el) return;

    startXRef.current = e.touches[0].pageX;
    scrollLeftRef.current = el.scrollLeft;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    const el = scrollRef.current;
    if (!el) return;

    const x = e.touches[0].pageX;
    const walk = (x - startXRef.current) * 1.2;
    el.scrollLeft = scrollLeftRef.current - walk;
  };


  const renderData = useMemo(() => trendData ?? [], [trendData]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <h3 className="font-medium text-md text-muted-foreground uppercase">
          <span className="font-mono">7</span> Day Forecast
        </h3>

        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <button className="text-muted-foreground hover:text-foreground transition-colors">
                <Info size={16} />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right" className="max-w-xs">
              <p className="text-sm">
                Forecasted THI values for the next 7 days
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <Card
        className={cn(
          'text-card-foreground',
          'bg-[#C47B55]/10 dark:bg-[#C47B55]/20 p-0 rounded-sm border-none',
          className,
        )}
      >
        <CardContent className="space-y-0 p-2">
          <div className="relative">
            {loading && <CardLoader />}

            {!loading && (
              <div className="relative">
                <DirectionalButton
                  direction="left"
                  onClick={() => scrollByAmount('left')}
                  className="-left-2.5"
                />

                <DirectionalButton
                  direction="right"
                  onClick={() => scrollByAmount('right')}
                  className="-right-2.5"
                />

                {/* Swipe container */}
                <div
                  ref={scrollRef}
                  className="flex gap-3 overflow-hidden pb-2.5 px-3 cursor-grab select-none"
                  onMouseDown={onMouseDown}
                  onMouseUp={onMouseLeaveOrUp}
                  onMouseLeave={onMouseLeaveOrUp}
                  onMouseMove={onMouseMove}
                  onTouchStart={onTouchStart}
                  onTouchMove={onTouchMove}
                >
                  {renderData.map((day) => {
                    const cardProps = transformToVerticalCardProps(day);
                    if (!cardProps) return null;

                    return (
                      <div key={day.time} className="shrink-0">
                        <VerticalCard {...cardProps} />
                      </div>
                    );
                  })}

                  {renderData.length === 0 && <NoDataPlaceholder />}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
