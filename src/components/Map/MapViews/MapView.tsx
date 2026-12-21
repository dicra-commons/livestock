import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setIsDrawerOpen } from '@/redux/slices/drawerSlice';

import HeatMapView from './HeatMapView';
import MapLoadingOverlay from './MapLoadingOverlay';


/* MapView                                                             */
const MapView = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setIsDrawerOpen(false));
  }, [dispatch]);

  return (
    <div className="relative w-full h-full">
      {/* Overlay sits above the map canvas, below the side drawers */}
      <MapLoadingOverlay />
      <HeatMapView />
    </div>
  );
};

export default MapView;
