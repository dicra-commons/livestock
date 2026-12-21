/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { MapPin, TimerIcon } from 'lucide-react';
import { useSelector } from 'react-redux';

import { selectHeatValuesOnMouseOver } from '@/redux/slices/heatmapSlice';
import { selectLatestAvailableDate } from '@/redux/slices/rasterSlice';
import { formatDate, parseDDMMYYYYToISO } from '@/utils/dateUtils';

// const MIN_DATE = new Date(2025, 11, 1); // 01 Dec 2025
// const MAX_DATE = new Date(2026, 0, 12); // 12 Jan 2026
// const CALENDAR_ZOOM_SCALE = 0.8;

const Legend = () => {
  const heatDetailsOnMouseOver = useSelector(selectHeatValuesOnMouseOver);
  const value = heatDetailsOnMouseOver?.value;

  const latestAvailableDate = useSelector(selectLatestAvailableDate);

  const lastUpdated = formatDate(parseDDMMYYYYToISO(latestAvailableDate));

  /* DATE STATE
  --*/
  // const [startDate, setStartDate] = useState<Date | undefined>();

  // const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  /* FORMAT HELPERS
  --*/
  const formatNum = (v: any) =>
    isNaN(Number(v)) ? '--' : Number(v).toFixed(2);

  // const formatDate = (date?: Date) => {
  //   if (!date) return null;
  //   return date.toISOString().split('T')[0]; // YYYY-MM-DD
  // };

  /* DATE HANDLERS
  --*/
  // const handleStartDateSelect = (date?: Date) => {
  //   setStartDate(date);

  //   if (date) {
  //     console.log('Start Date:', formatDate(date));
  //   }

  //   if (date) {
  //     setIsPopoverOpen(false);
  //   }
  // };

  const thiValue = value?.pixelValues?.[0];
  const lat = value?.lat;
  const lng = value?.lng;

  /* DATE DISABLE LOGIC
  --*/
  // const disableOutsideRange = (date: Date) =>
  //   date < MIN_DATE || date > MAX_DATE;

  return (
    <div
      className="
        p-3 rounded-md backdrop-blur-2xl
        bg-white/35
        border border-white/30
        shadow-[0_10px_30px_rgba(0,0,0,0.18)]

        dark:bg-[#7A7A7A]/80
        dark:border-white/20
        dark:shadow-[0_8px_25px_rgba(0,0,0,0.35)]

        w-70 min-w-55
        space-y-4
      "
    >
      {/* TITLE
         */}
      <div className="font-bold text-[20px] leading-tight">
        Cattle Heat Index
      </div>

      {/* VALUE
         */}
      <div className="font-mono font-semibold text-[22px] mt-2 leading-none">
        {thiValue != null ? formatNum(thiValue) : '--'}
      </div>

      {/* LAT / LONG
         */}
      {lat != null && lng != null && (
        <div className="flex items-center gap-2 mt-2 text-sm">
          <MapPin size={14} />
          <span className="font-mono">
            {formatNum(lat)}, {formatNum(lng)}
          </span>
        </div>
      )}

      {/* LAST UPDATED
         */}
      <div className="flex items-center gap-2 mt-2 text-sm pb-1">
        <TimerIcon size={14} />

        <div className="flex gap-2 items-center">
          <span>Last updated :</span>
          <span className="font-mono">{lastUpdated}</span>
        </div>

        {/* DATE RANGE POPOVER */}
        {/* <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
          <PopoverTrigger asChild>
            <button
              className="
                ml-auto p-1.5 rounded-md
                hover:bg-black/5 dark:hover:bg-white/10
                transition 
              "
              aria-label="Select date range"
            >
              <CalendarIcon size={16} />
            </button>
          </PopoverTrigger>

          <PopoverContent
            align="center"
            className="
              w-auto
              p-3
              rounded-xl
              bg-white dark:bg-[#1F1F1F]
              border border-border
              shadow-2xl
            "
          >
            <div className="flex gap-3">
              <div
                className="
                  rounded-lg
                  border border-border
                  bg-muted/30 dark:bg-muted/20
                  p-2
                  inline-flex flex-col
                "
              >
                <div className="text-sm font-medium mb-1.5">
                  Select Start Date
                </div>

                <div
                  className="inline-flex"
                  style={{ zoom: `${CALENDAR_ZOOM_SCALE}` }}
                >
                  <DayPicker
                    mode="single"
                    selected={startDate}
                    onSelect={handleStartDateSelect}
                    disabled={disableOutsideRange}
                    captionLayout="dropdown"
                    fromYear={2025}
                    toYear={2026}
                  />
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover> */}
      </div>
    </div>
  );
};

export default Legend;
