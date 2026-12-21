/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { getHeatAlert } from './alertConfig';

import { SidePanelHeader } from './SidePanelHeader';
import { SevenDayOutlook } from './CardSections/SevenDayOutlook/SevenDayOutlook';

import { Badge, Card, CardContent } from '@/components/ui';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectIsDrawerOpen,
  setIsDrawerOpen,
} from '@/redux/slices/drawerSlice';
import { selectHeatValuesOnClick } from '@/redux/slices/heatmapSlice';
import { useEffect, useRef, useState } from 'react';
import { getTHITrendData } from '@/api/ApiService';
import HeatTrend from './CardSections/HeatTrend/HeatTrend';
import { Info } from 'lucide-react';
import { setSearchedLocation } from '@/redux/slices/unsavedSlices';
import { selectLatestAvailableDate } from '@/redux/slices/rasterSlice';
import { formatDate, parseDDMMYYYYToISO } from '@/utils/dateUtils';

const METHODOLOGY_DESCRIPTION =
  'The Cattle Heat Index is calculated using the Temperature-Humidity Index (THI), which combines ambient temperature and relative humidity to assess heat stress levels in livestock. The THI formula integrates dry bulb temperature and relative humidity data from ERA5 climate reanalysis to provide a standardized measure of thermal comfort for cattle. Values are categorized into stress levels: Normal (THI < 72), Alert (72-79), Danger (79-89), and Emergency (≥ 89). This approach enables real-time monitoring and forecasting of heat stress conditions, supporting proactive management decisions to protect animal welfare and maintain productivity during periods of thermal stress.';

export default function SidePanel() {
  const dispatch = useDispatch();
  const isDrawerOpen = useSelector(selectIsDrawerOpen);
  const heatIndexDetails = useSelector(selectHeatValuesOnClick);

  const latestAvailableDate = useSelector(selectLatestAvailableDate);

  const lastUpdated = formatDate(parseDDMMYYYYToISO(latestAvailableDate));

  // Ensure we have pixelValues
  const pixelValue = heatIndexDetails?.pixelValues?.[0] ?? 0;

  const alert = getHeatAlert(pixelValue);

  const heatValuesOnClick = useSelector(selectHeatValuesOnClick);

  const [trendData, setTrendData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);

  const [trendDateRange, setTrendDateRange] = useState({
    start_date: '',
    end_date: '',
  });

  const lastCoordsRef = useRef<string | null>(null);

  const fetchTrendData = useRef(async (payload: any) => {
    try {
      setLoading(true);

      const res = await getTHITrendData(payload);
      const apiData = res?.data;

      if (res?.status === 200 && Array.isArray(apiData) && apiData.length > 0) {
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
  });

  /* Efficient + safe API trigger                                   */
  useEffect(() => {
    const lat = heatValuesOnClick?.coordinates?.lat;
    const lng = heatValuesOnClick?.coordinates?.lng;

    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;

    const startDate = trendDateRange?.start_date;
    const endDate = trendDateRange?.end_date;

    if (
      typeof startDate !== 'string' ||
      typeof endDate !== 'string' ||
      !startDate.trim() ||
      !endDate.trim()
    ) {
      return;
    }

    // include date range in the key
    const requestKey = `${lat},${lng},${startDate},${endDate}`;

    if (lastCoordsRef.current === requestKey) return;

    lastCoordsRef.current = requestKey;

    fetchTrendData.current({
      latitude: lat,
      longitude: lng,
      start_date: startDate,
      end_date: endDate,
    });
  }, [
    heatValuesOnClick?.coordinates,
    trendDateRange?.start_date,
    trendDateRange?.end_date,
  ]);

  const handleClose = () => {
    dispatch(setIsDrawerOpen(false));
    dispatch(setSearchedLocation(null));
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <motion.aside
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className={cn(`
            absolute top-0 right-0 rounded-lg
            h-full w-full
            bg-background
            backdrop-blur-md
            border border-border
            shadow-sm
            flex flex-col
            md:top-5 md:right-5 md:h-[95%]
            md:w-[53%] lg:w-[36%] xl:w-[38%] 2xl:w-[30%]
            xl:min-w-[420px] 2xl:min-w-[460px] max-w-[540px]
            z-50
          `)}
        >
          {/* FIXED HEADER */}
          <div className="shrink-0 sticky top-0 z-10 bg-background pt-6 px-6 pb-3 rounded-xl">
            <div
              className="relative flex items-stretch justify-between rounded-md p-5
                 bg-[#C47B55]/10 dark:bg-[#C47B55]/20"
            >
              {/* Close button inside card */}
              <button
                onClick={handleClose}
                className="absolute -top-6 -right-6 text-xl font-bold text-foreground 
                   hover:bg-muted h-8 w-8 flex items-center justify-center rounded-full"
              >
                ×
              </button>

              <SidePanelHeader title={heatIndexDetails?.region_name} />
            </div>
          </div>

          {/* SCROLLABLE CONTENT */}
          <div className="flex-1 overflow-y-auto flex flex-col thin-scrollbar px-6 py-4 space-y-6">
            {/* MAIN CONTENT */}

            <div className="space-y-2">
              <p className="text-black dark:text-foreground font-semibold text-[26px] leading-relaxed">
                Cattle Heat Index
              </p>

              <div className="flex flex-col">
                <span
                  className={`text-justify text-[15px] transition-all duration-300 ${
                    !showFullDescription ? 'line-clamp-3 overflow-hidden' : ''
                  }`}
                >
                  {METHODOLOGY_DESCRIPTION}
                </span>
                {METHODOLOGY_DESCRIPTION.split(' ').length > 50 && (
                  <button
                    className="text-sm mt-1 self-start"
                    onClick={() => setShowFullDescription(!showFullDescription)}
                    style={{ color: '#C47B55' }}
                  >
                    {showFullDescription ? 'Read Less' : 'Read More'}
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <h3
                  className={cn(
                    'font-medium',
                    'text-md',
                    'leading-[100%]',
                    'tracking-[0]',
                    'align-middle',
                    'text-muted-foreground uppercase',
                  )}
                >
                  Current
                </h3>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button className="text-muted-foreground hover:text-foreground transition-colors">
                        <Info size={16} />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent
                      side="right"
                      align="center"
                      className="max-w-xs"
                    >
                      <p className="text-sm">
                        Current THI value and stress level based on latest
                        available data
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>

              <Card className="bg-[#C47B55]/10 dark:bg-[#C47B55]/20 border-none shadow-none p-0 rounded-md">
                <CardContent className="p-5 h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between pb-0 gap-3">
                    <div className="flex items-center gap-3 shrink-0">
                      <p className="font-mono text-[30.39px] font-medium leading-[100%] text-foreground">
                        {Number(pixelValue).toFixed(2)}
                      </p>
                      <Badge
                        className={cn(
                          'px-2 py-1 text-xs font-semibold tracking-wide shrink-0',
                          alert.badge,
                        )}
                      >
                        {alert.label}
                      </Badge>
                    </div>

                    <div
                      className="flex flex-col items-end leading-none gap-1.5 shrink-0 text-right"
                    >
                      <p className="text-[11px] font-medium text-foreground whitespace-nowrap">
                        Calculated on
                      </p>
                      <p className="font-mono text-[14px] font-normal text-foreground whitespace-nowrap">
                        {lastUpdated}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* SEVEN DAY OUTLOOK */}
            <SevenDayOutlook />

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <h3
                  className={cn(
                    'font-medium',
                    'text-md',
                    'leading-[100%]',
                    'tracking-[0]',
                    'align-middle',
                    'text-muted-foreground uppercase',
                  )}
                >
                  Trend
                </h3>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button className="text-muted-foreground hover:text-foreground transition-colors">
                        <Info size={16} />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent
                      side="right"
                      align="center"
                      className="max-w-xs"
                    >
                      <p className="text-sm">
                        Historical THI trend data showing heat stress patterns
                        over time
                      </p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>

              <Card className="bg-[#C47B55]/10 dark:bg-[#C47B55]/20 p-2 rounded-sm border-none">
                <div className="space-y-0">
                  <div className="flex min-h-40 items-center justify-center">
                    {loading ? (
                      <div className="flex flex-col items-center gap-3">
                        <div
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: '50%',
                            border: '3px solid #d1d5db',
                            borderTopColor: '#C47B55',
                            animation: 'heat-chart-spin 0.9s linear infinite',
                          }}
                        />
                        <p
                          style={{
                            margin: 0,
                            fontSize: '10px',
                            fontWeight: 500,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            animation: 'heat-chart-pulse 1.8s ease-in-out infinite',
                          }}
                          className="text-muted-foreground"
                        >
                          Loading Chart...
                        </p>
                        <style>{`
                          @keyframes heat-chart-spin { to { transform: rotate(360deg); } }
                          @keyframes heat-chart-pulse { 0%,100%{opacity:1} 50%{opacity:0.35} }
                        `}</style>
                      </div>
                    ) : (
                      <HeatTrend
                        data={trendData}
                        chart="timeseries"
                        showHeader={false}
                        trendDateRange={trendDateRange}
                        setTrendDateRange={setTrendDateRange}
                      />
                    )}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
