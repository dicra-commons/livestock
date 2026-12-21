'use client';

import { Fragment, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import {
  setIsLeftPanelOpen,
  selectIsLeftPanelOpen,
  selectIsMapLoading,
  setIsDrawerOpen,
} from '@/redux/slices/drawerSlice';

import { Button, Tag } from '@/components/ui';
import { useMediaQuery } from 'react-responsive';
import DicraSmall from '@/assets/image/dicra-small.svg';
import { setSelectedTHILayer } from '@/redux/slices/heatmapSlice';
import { monthlyData, THI_TIF_LAYERS } from './layerConstants';

const TAG_COLORS = [
  `text-[#8A52C1]`,
  `text-[#A3B85A]`,
  `text-[#5C9EDC]`,
  `text-[#CC6B99]`,
  `text-[#3A7F7A]`,
  `text-[#D77A3E]`,
  `text-[#7B6EA0]`,
];

const LayerSelection = () => {
  const dispatch = useDispatch();

  const panelOpen = useSelector(selectIsLeftPanelOpen);
  const isMapLoading = useSelector(selectIsMapLoading);

  const isMobile = useMediaQuery({ maxWidth: 768 });
  const is2XL = useMediaQuery({ query: `(min-width: 1536px)` });

  const [touchStartX, setTouchStartX] = useState(0);
  const [touchEndX, setTouchEndX] = useState(0);

  const [selectedTif, setSelectedTif] = useState<string>(THI_TIF_LAYERS[0].url);
  const [selectedMonthlyKey, setSelectedMonthlyKey] = useState<string | null>(
    null
  );
  const [selectedCategoryForMonthly, setSelectedCategoryForMonthly] = useState<
    string | null
  >(null);

  const monthlyEntries = selectedCategoryForMonthly
    ? monthlyData[selectedCategoryForMonthly]
    : null;

  const SWIPE_THRESHOLD = 60;

  const colorFor = (i: number) => TAG_COLORS[i % TAG_COLORS.length];

  const isInteractiveElement = (el: HTMLElement | null) =>
    !!el?.closest(`button, a, [role="button"], [data-no-swipe]`);

  useEffect(() => {
    // Dispatch default THI layer on page load
    dispatch(setSelectedTHILayer(THI_TIF_LAYERS[0].url));
  }, [dispatch]);

  return (
    <Fragment>
      <AnimatePresence>
        {panelOpen && (
          <motion.aside
            onTouchStart={(e) => {
              if (!isMobile || isInteractiveElement(e.target as HTMLElement))
                return;
              setTouchStartX(e.touches[0].clientX);
            }}
            onTouchMove={(e) => {
              if (!isMobile || isInteractiveElement(e.target as HTMLElement))
                return;
              setTouchEndX(e.touches[0].clientX);
            }}
            onTouchEnd={() => {
              if (!isMobile) return;
              if (touchEndX - touchStartX < -SWIPE_THRESHOLD) {
                dispatch(setIsLeftPanelOpen(false));
              }
              setTouchStartX(0);
              setTouchEndX(0);
            }}
            initial={{ x: `-100%` }}
            animate={{ x: 0 }}
            exit={{ x: `-100%` }}
            transition={{ duration: 0.45, ease: `easeInOut` }}
            className={`
              absolute top-0 left-0
              h-full bg-background border border-border shadow-sm
              flex flex-col gap-4 p-4
              w-full md:top-5 md:left-5 md:h-[95%]
              md:w-[53%] lg:w-[35%] 2xl:w-[25%] rounded-lg
              ${isMapLoading ? `z-60` : `z-50`}
            `}
          >
            <div
              className={`
                flex flex-col w-full h-full
                overflow-auto overflow-x-hidden
                thin-scrollbar pr-1 space-y-4 relative z-10
              `}
            >
              {/* HEADER */}
              <div className={`flex items-center justify-between mb-2 md:mb-4`}>
                <h3
                  className={`text-[18px] font-medium tracking-wider uppercase`}
                >
                  Heat Index Selection
                </h3>
                <button
                  onClick={() => dispatch(setIsLeftPanelOpen(false))}
                  className={`p-1 -mt-1`}
                >
                  <ChevronLeft />
                </button>
              </div>

              {/* CATEGORY SECTION */}
              <div className={`py-4 border-t border-gray-300`}>
                <div className={`grid grid-cols-[25%_75%] items-center gap-2`}>
                  <div
                    className={`text-sm pt-1 font-semibold uppercase tracking-widest text-gray-400`}
                  >
                    Category
                  </div>

                  <div className={`grid grid-cols-2 gap-1.25 items-stretch`}>
                    {THI_TIF_LAYERS.map((layer, idx) => {
                      const hasMonthly = !!monthlyData[layer.label];

                      // Selected if either this is the category that opened monthly OR the selectedTif matches this layer
                      const isSelected =
                        selectedCategoryForMonthly === layer.label ||
                        (selectedMonthlyKey === null &&
                          selectedTif === layer.url);

                      return (
                        <button
                          key={layer.url}
                          onClick={() => {
                            setSelectedMonthlyKey(null);

                            if (hasMonthly) {
                              setSelectedCategoryForMonthly(layer.label); // open monthly section
                              setSelectedTif('');
                              return; // do not dispatch or set selectedTif yet
                            }

                            // No monthly: clear category, set TIF directly
                            setSelectedCategoryForMonthly(null);
                            setSelectedTif(layer.url);
                            dispatch(setSelectedTHILayer(layer.url));
                          }}
                          className={`w-full h-full flex`}
                        >
                          <Tag
                            selected={isSelected}
                            className={`
                              ${colorFor(idx)}
                              w-full h-full flex items-start justify-start
                              text-left px-1 py-1
                              leading-normal whitespace-normal
                            `}
                          >
                            {layer.label.toUpperCase()}
                          </Tag>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* MONTHLY DATA SECTION */}
              {monthlyEntries && (
                <div className={`py-4 border-t border-gray-300`}>
                  <div
                    className={`grid grid-cols-[25%_75%] items-center gap-2`}
                  >
                    <div
                      className={`text-sm pt-1 font-semibold uppercase tracking-widest text-gray-400`}
                    >
                      Timeline
                    </div>

                    <div className={`grid grid-cols-2 gap-1.25 items-stretch`}>
                      {Object.entries(monthlyEntries)
                        .sort(([dayA], [dayB]) => Number(dayA) - Number(dayB))
                        .map(([day, item], index) => {
                          const isSelected = selectedMonthlyKey === day;

                          return (
                            <button
                              key={day}
                              onClick={() => {
                                setSelectedMonthlyKey(day);
                                setSelectedTif(item.url);
                                setSelectedCategoryForMonthly(null);
                                dispatch(setSelectedTHILayer(item.url));
                              }}
                              className={`w-full h-full flex`}
                            >
                              <Tag
                                selected={isSelected}
                                className={`
                                  ${colorFor(index)}
                                  w-full h-full flex items-start justify-start
                                  text-left px-1 py-1
                                  leading-normal whitespace-normal
                                `}
                              >
                                {item.label.toUpperCase()}
                              </Tag>
                            </button>
                          );
                        })}
                    </div>
                  </div>
                </div>
              )}

              {/* BACKGROUND IMAGE */}
              {is2XL && (
                <div
                  className={`
                    pointer-events-none absolute bottom-[5%] -left-[20%]
                    w-full h-[75%] overflow-hidden z-0
                  `}
                >
                  <img
                    src={DicraSmall}
                    alt={`Panel background`}
                    className={`
                      absolute bottom-0 w-full h-[60%]
                      opacity-20 dark:opacity-50 select-none
                    `}
                  />
                </div>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* OPEN PANEL BUTTON */}
      {!panelOpen && (
        <div className={`absolute top-4 left-4 z-20`}>
          <Button
            onClick={() => {
              dispatch(setIsLeftPanelOpen(true));
              dispatch(setIsDrawerOpen(false));
            }}
            variant={`outline`}
            size={`lg`}
            className={`
              rounded-sm p-3 backdrop-blur-2xl
              flex items-center gap-2
              bg-white border border-white/30 shadow-md
            `}
          >
            <span className={`text-md font-medium`}>Heat Index Layers</span>
            <ChevronRight className={`h-4 w-4`} />
          </Button>
        </div>
      )}
    </Fragment>
  );
};

export default LayerSelection;

/**
 * DEFAULT => current date
 */
