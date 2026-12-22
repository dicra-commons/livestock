/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { SidePanelHeader } from './SidePanelHeader';

import LivestockCount from '@/assets/image/common/livestock.svg?raw';
import HospitalCount from '@/assets/image/common/hospital.svg?raw';
import DoctorCount from '@/assets/image/common/doctor.svg?raw';
import PoultryCount from '@/assets/image/common/poultry.svg?raw';

import { useMediaQuery } from 'react-responsive';
import { MetricCard } from '@/components/CustomCards/MetricCard';
import {
  Card,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui';
import { PieMetricApexChart } from '@/components/CustomCharts/PieMetricApexChart';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectIsDrawerOpen,
  setIsDrawerOpen,
} from '@/redux/slices/drawerSlice';
import {
  selectSelectedRegionFromMap,
  setSearchedLocation,
  setSelectedRegionFromMap,
} from '@/redux/slices/unsavedSlices';
import { useEffect, useRef, useState, useMemo } from 'react';
import { getLivestockCountData } from '@/api/ApiService';
import { Info } from 'lucide-react';

function formatWithCommas(value: any) {
  if (value === null || value === undefined || value === '' || isNaN(value)) {
    return '-';
  }

  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

const safeNumber = (value: any) => {
  if (
    value === undefined ||
    value === null ||
    Number.isNaN(value) ||
    value === 0
  ) {
    return '-';
  }

  return formatWithCommas(value);
};

export default function SidePanel() {
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const dispatch = useDispatch();

  const isDrawerOpen = useSelector(selectIsDrawerOpen);
  const selectedRegionFromMap = useSelector(selectSelectedRegionFromMap);

  const [isLoading, setIsLoading] = useState(false);
  const [livestockCensusData, setLivestockCensusData] = useState<any>(null);

  /* DRAWER AUTO CLOSE */
  useEffect(() => {
    if (!selectedRegionFromMap) {
      dispatch(setIsDrawerOpen(false));
    }
  }, [selectedRegionFromMap, dispatch]);

  /* METRICS */
  const metrics = useMemo(() => {
    if (!livestockCensusData) return [];

    const arr = [];

    if (livestockCensusData.total_animals !== undefined) {
      arr.push({
        id: 'total-animals',
        label: 'Livestock',
        value: safeNumber(livestockCensusData.total_animals),
        icon: LivestockCount,
      });
    }

    if (livestockCensusData.total_poultry !== undefined) {
      arr.push({
        id: 'total-poultry',
        label: 'Poultry',
        value: safeNumber(livestockCensusData.total_poultry),
        icon: PoultryCount,
      });
    }

    if (livestockCensusData.vet_hospitals !== undefined) {
      arr.push({
        id: 'vet-hospitals',
        label: 'Veterinary Hospitals',
        value: safeNumber(livestockCensusData.vet_hospitals),
        icon: HospitalCount,
      });
    }

    if (livestockCensusData.vet_doctors !== undefined) {
      arr.push({
        id: 'vet-doctors',
        label: 'Veterinary Doctors',
        value: safeNumber(livestockCensusData.vet_doctors),
        icon: DoctorCount,
      });
    }

    return arr;
  }, [livestockCensusData]);

  /* CATTLE STATS (RAW VALUES) */
  const CATTLE_KEYS = [
    'cattle',
    'sheep',
    'horse',
    'mule',
    'camel',
    'buffalo',
    'goat',
    'pony',
    'donkey',
    'pig',
  ];

  const cattleStats = useMemo(() => {
    if (!livestockCensusData) return [];

    return CATTLE_KEYS.filter(
      (key) =>
        typeof livestockCensusData[key] === 'number' &&
        livestockCensusData[key] > 0,
    )
      .map((key) => ({
        label: key
          .split('_')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' '),
        value: livestockCensusData[key], // RAW VALUE
      }))
      .sort((a, b) => b.value - a.value);
  }, [livestockCensusData]);

  /* FETCH */
  const fetchLivestockCensusData = useRef(async (data: any) => {
    try {
      setIsLoading(true);
      const res = await getLivestockCountData(data);

      if (res?.status === 200 && res.data.code === 200) {
        setLivestockCensusData(res.data.data);
      } else {
        setLivestockCensusData(null);
      }
    } catch (e) {
      setLivestockCensusData(null);
    } finally {
      setIsLoading(false);
    }
  });

  useEffect(() => {
    if (!selectedRegionFromMap) {
      setLivestockCensusData(null);
      return;
    }

    const state_name = (
      selectedRegionFromMap.stname ||
      selectedRegionFromMap.STNAME ||
      selectedRegionFromMap.state ||
      selectedRegionFromMap.state_name ||
      ''
    )
      .toString()
      .trim()
      .toLowerCase();

    const district_name = (
      selectedRegionFromMap.dtname ||
      selectedRegionFromMap.DTNAME ||
      selectedRegionFromMap.district ||
      selectedRegionFromMap.district_name ||
      ''
    )
      .toString()
      .trim()
      .toLowerCase();

    if (!state_name || !district_name) {
      setLivestockCensusData(null);
      return;
    }

    fetchLivestockCensusData.current({
      state_name,
      district_name,
    });
  }, [selectedRegionFromMap]);

  /* CLOSE */
  const handleClose = () => {
    dispatch(setIsDrawerOpen(false));
    dispatch(setSearchedLocation(null));
    dispatch(setSelectedRegionFromMap(null));
  };

  /* LOADER */
  const LoaderBox = () => (
    <div className="bg-[#C47B55]/10 dark:bg-[#C47B55]/20 rounded-sm flex flex-col items-center justify-center gap-3 py-8">
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: '50%',
          border: '3px solid #d1d5db',
          borderTopColor: '#C47B55',
          animation: 'stat-spin 0.9s linear infinite',
        }}
      />
      <p
        style={{
          margin: 0,
          fontSize: '10px',
          fontWeight: 500,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          animation: 'stat-pulse 1.8s ease-in-out infinite',
        }}
        className="text-muted-foreground"
      >
        Loading Chart...
      </p>
      <style>{`
        @keyframes stat-spin { to { transform: rotate(360deg); } }
        @keyframes stat-pulse { 0%,100%{opacity:1} 50%{opacity:0.35} }
      `}</style>
    </div>
  );

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <motion.aside
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          className={cn(`
            absolute top-0 right-0 rounded-none md:rounded-lg
            h-full w-full bg-background backdrop-blur-md
            border border-border shadow-sm flex flex-col
            md:top-5 md:right-5 md:h-[95%]
            md:w-[53%] lg:w-[36%] xl:w-[38%] 2xl:w-[30%]
            xl:min-w-[420px] 2xl:min-w-[460px] max-w-[540px] z-50
          `)}
        >
          {/* HEADER */}
          <div className="sticky top-0 z-10 bg-background pt-4 px-4 pb-2 md:pt-6 md:px-6 md:pb-3 rounded-none md:rounded-lg">
            <div className="relative rounded-md p-3.5 md:p-5 bg-[#C47B55]/10 dark:bg-[#C47B55]/20">
              <button
                onClick={handleClose}
                className="absolute top-2 right-2 md:-top-6 md:-right-6 text-xl font-bold text-foreground 
                   hover:bg-muted h-9 w-9 md:h-8 md:w-8 flex items-center justify-center rounded-full"
              >
                ×
              </button>

              <SidePanelHeader
                title={`${selectedRegionFromMap?.dtname || selectedRegionFromMap?.DTNAME || selectedRegionFromMap?.district || ''}, ${selectedRegionFromMap?.stname || selectedRegionFromMap?.STNAME || selectedRegionFromMap?.state || ''}`}
              />
            </div>
          </div>

          {/* CONTENT */}
          <div className="flex-1 overflow-y-auto px-4 pt-3 pb-20 space-y-5 md:px-6 md:py-4 md:space-y-6 thin-scrollbar">
            {/* METRICS */}
            <section className="space-y-3 md:space-y-4">
              <HeaderWithTooltip
                title="Livestock Metrics"
                content="Key livestock counts for the selected region, including total livestock and poultry populations based on the latest available census data."
                isMobile={isMobile}
              />

              {isLoading && <LoaderBox />}
              {!isLoading && metrics.length > 0 && (
                <div className="grid grid-cols-2 gap-2.5 md:gap-4">
                  {metrics.map((m) => (
                    <MetricCard key={m.id} {...m} />
                  ))}
                </div>
              )}
              {!isLoading && !livestockCensusData && <Empty />}
            </section>

            {/* CATTLE STATS */}
            <section className="space-y-3 md:space-y-4">
              <HeaderWithTooltip
                title="Cattle Statistics"
                content="Distribution of cattle and livestock categories based on actual census counts for the selected region."
                isMobile={isMobile}
              />

              {isLoading && <LoaderBox />}
              {!isLoading && cattleStats.length > 0 && (
                <Card className="bg-[#C47B55]/10 dark:bg-[#C47B55]/20 border-none">
                  <PieMetricApexChart data={cattleStats} />
                </Card>
              )}
              {!isLoading && !livestockCensusData && <Empty />}
            </section>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

/* SMALL HELPERS */

const HeaderWithTooltip = ({ title, content, isMobile }: any) => (
  <div className="flex items-center gap-2">
    <h3 className="text-sm md:text-md font-medium uppercase text-muted-foreground">
      {title}
    </h3>
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button className="text-muted-foreground hover:text-foreground">
            <Info size={16} />
          </button>
        </TooltipTrigger>
        <TooltipContent
          side={isMobile ? 'top' : 'right'}
          collisionPadding={8}
          className="max-w-xs text-sm"
        >
          {content}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  </div>
);

const Empty = () => (
  <div className="bg-[#C47B55]/10 dark:bg-[#C47B55]/20 text-center text-muted-foreground py-8 rounded-sm">
    No livestock data available
  </div>
);
