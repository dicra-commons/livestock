import MapView from '@/components/Map/MapViews/MapView';
import SidePanel from './SidePanel/SidePanel';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectIsMapLoading,
  setIsLeftPanelOpen,
} from '@/redux/slices/drawerSlice';
import { useMediaQuery } from 'react-responsive';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui';

import { motion } from 'framer-motion';
import Legend from '@/components/Map/Legends/Legend';
import { setSelectedTHILayer } from '@/redux/slices/heatmapSlice';
import { getLatestTHILayer } from '@/api/ApiService';
import { decryptJose } from '@/utils/decrypt';
import { setLatestAvailableDate } from '@/redux/slices/rasterSlice';

const HeatImpact = () => {
  const dispatch = useDispatch();
  const isMapLoading = useSelector(selectIsMapLoading);
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const is2XL = useMediaQuery({ query: '(min-width: 1536px)' });

  const isLeftPanelOpen = false; //useSelector(selectIsLeftPanelOpen);

  const [showLegend, setShowLegend] = useState(false);

  const fetchLatestTHILayer = useRef(async () => {
    try {
      const res = await getLatestTHILayer();

      if (res?.status === 200 && res.data) {
        const decrypted = await decryptJose(res.data);
        // console.log('decrypted', decrypted);

        dispatch(setSelectedTHILayer(decrypted.latest_blob_name));

        // dispatch(
        //   setSelectedTHILayer(
        //     'https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev/livestock_thi/raster/THI_1KM_2026-02-02.tif',
        //   ),
        // );

        dispatch(setLatestAvailableDate(decrypted.latest_date));
      }
    } catch (e) {
      // Empty catch
    }
  });

  useEffect(() => {
    fetchLatestTHILayer.current();
  }, []);

  useEffect(() => {
    if (isMobile) {
      // Screen switched to mobile to close panel
      dispatch(setIsLeftPanelOpen(false));
    } else {
      // Screen switched to tablet/desktop to open panel
      dispatch(setIsLeftPanelOpen(true));
    }
  }, [isMobile, dispatch]);

  return (
    <div
      className={`
        relative
        h-full
        w-full flex flex-col
        bg-background overflow-hidden
      `}
    >
      {/* <div className={isMapLoading ? 'z-999' : 'z-50'}>
        <LayerSelection />
      </div> */}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div></div>
        <div></div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="relative h-full sm:h-[88vh] lg:h-full border overflow-hidden">
          {/* Map */}
          <MapView />

          {/* MOBILE LEGEND TOGGLE BUTTON  */}
          {isMobile && (
            <Button
              onClick={() => setShowLegend((prev) => !prev)}
              size={'default'}
              className={`p-3 rounded-md 
              text-black
                backdrop-blur-2xl 
                
              bg-white/35
                border border-white/30
                shadow-[0_10px_30px_rgba(0,0,0,0.18)]

              dark:text-white
              dark:bg-[#7A7A7A]/80
              dark:border-white/20
                dark:shadow-[0_8px_25px_rgba(0,0,0,0.35)]
                 
                ${isMobile ? 'bottom-18' : 'bottom-3'}
                
              `}
            >
              Legend
            </Button>
          )}

          {/*  Legend (mobile toggled, desktop always visible)  */}
          {(showLegend || !isMobile) && (
            <motion.div
              className={`
                absolute
                ${isMobile ? 'bottom-30' : 'bottom-5'}
                ${isMapLoading ? 'z-50' : 'z-10'}
                flex flex-col gap-3 w-[70%] max-w-60 sm:w-auto
              `}
              animate={{
                left: isLeftPanelOpen ? (is2XL ? '26.5%' : '38.5%') : '16px',
              }}
              transition={{
                type: 'tween',
                duration: 0.45,
                ease: 'easeInOut',
              }}
            >
              <Legend />
            </motion.div>
          )}

          {/* Side Panel */}
          <SidePanel />
        </div>
      </div>
    </div>
  );
};

export default HeatImpact;
