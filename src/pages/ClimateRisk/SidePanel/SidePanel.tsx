/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { HEAT_ALERT_CONFIG, rankingIndexDummy } from './alertConfig';

import { SidePanelHeader } from './SidePanelHeader';
import { ClimateRisk } from './CardSections/ClimateRisk/ClimateRisk';
import { Card } from '@/components/ui';
import { allParamsDummyData } from '@/utils/dummyData';
import { CustomRadarChart } from '@/components/CustomCharts/CustomRadarChart';
import RiskAssessment from './CardSections/RiskAssessment/RiskAssessment';

export default function SidePanel() {
  const isDrawerOpen = true;

  const alertKey = 'WARNING';
  const alert = HEAT_ALERT_CONFIG[alertKey];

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
            md:w-[53%] lg:w-[33%] xl:w-[38%] 2xl:w-[30%]
            xl:min-w-[420px] 2xl:min-w-[460px] max-w-[540px]
            z-50
          `)}
        >
          {/* FIXED HEADER */}
          <div className="shrink-0 sticky top-0 z-10 bg-background p-4 rounded-lg">
            <SidePanelHeader
              title="Sector 4"
              updatedAt="Updated 1hr ago"
              alert={alert as any}
            />
          </div>

          {/* SCROLLABLE CONTENT */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 flex flex-col gap-4 thin-scrollbar">
            <Card className="bg-[#FDFBF6] dark:bg-muted/40 p-2 rounded-sm">
              <ClimateRisk
                rankingIndex={rankingIndexDummy}
                regionRank={{ rank: 10 }}
              />
            </Card>

            <Card className="bg-[#FDFBF6] dark:bg-muted/40 p-2 rounded-sm">
              <div className="space-y-3">
                <h3
                  className={cn(
                    'font-medium p-3',
                    'text-[18px]',
                    'leading-[100%]',
                    'tracking-normal',
                    'align-middle',
                    'text-muted-foreground'
                  )}
                >
                  Risk Factor Analysis
                </h3>
                <CustomRadarChart data={allParamsDummyData} />
              </div>
            </Card>

            <Card className="bg-[#FDFBF6] dark:bg-muted/40 p-2 rounded-sm">
              <div className="space-y-3">
                <h3
                  className={cn(
                    'font-medium p-3',
                    'text-[18px]',
                    'leading-[100%]',
                    'tracking-normal',
                    'align-middle',
                    'text-muted-foreground'
                  )}
                >
                  Risk Assessment
                </h3>
                <RiskAssessment />
              </div>
            </Card>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
