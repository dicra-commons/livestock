import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { selectIsMapLoading } from '@/redux/slices/drawerSlice';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * MapLoadingOverlay
 *
 * Isolated subscriber to `isMapLoading`, only this component re-renders
 * on loading state changes (§2.4 re-render isolation from the loading arc).
 *
 * Renders a full-cover frosted-glass spinner over the map container.
 * Must be placed inside a `relative`-positioned parent that wraps the map canvas.
 */
const MapLoadingOverlay = () => {
  const isMapLoading = useSelector(selectIsMapLoading);

  // 150ms debounce: avoids a flash on fast cache hits where the layer
  // resolves before the human eye registers it.
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!isMapLoading) {
      setShow(false);
      return;
    }
    const t = setTimeout(() => setShow(true), 150);
    return () => clearTimeout(t);
  }, [isMapLoading]);

  // 10s hard-stop: forces the overlay off even if Redux never clears,
  // preventing the spinner from being stuck indefinitely in the UI.
  useEffect(() => {
    if (!show) return;
    const safetyOff = setTimeout(() => setShow(false), 10_000);
    return () => clearTimeout(safetyOff);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="map-loading-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          className="absolute inset-0 z-[200] flex flex-col items-center justify-center pointer-events-none"
          style={{
            background: 'rgba(255,255,255,0.18)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
          }}
        >
          {/* Two-tone ring: gray track + terra-cotta arc */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
            style={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              border: '5px solid #d1d5db',
              borderTopColor: '#C47B55',
              borderRightColor: '#C47B55',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MapLoadingOverlay;
