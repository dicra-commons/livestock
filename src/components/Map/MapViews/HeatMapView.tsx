/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import { useMediaQuery } from 'react-responsive';
import '../maplibreWorker';
import { Protocol } from 'pmtiles';
import { cogProtocol, locationValues } from '@geomatico/maplibre-cog-protocol';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useTheme } from '@/hooks/use-theme';

import { getTHIColorRange } from './getCogMinMax';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectSelectedTHILayer,
  setHeatValuesOnClick,
  setHeatValuesOnMouseOver,
} from '@/redux/slices/heatmapSlice';
import {
  selectIsDrawerOpen,
  setIsDrawerOpen,
  setIsLeftPanelOpen,
  setIsMapLoading,
} from '@/redux/slices/drawerSlice';
import { reverseGeocode } from '@/utils/reverseGeocode';

import { MapPin } from 'lucide-react';
import ReactDOMServer from 'react-dom/server';
import {
  selectSearchedLocation,
  setSearchedLocation,
} from '@/redux/slices/unsavedSlices';

import {
  switchBasemapStyle,
  LIGHT_BASEMAP_STYLE,
  DARK_BASEMAP_STYLE,
  MAP_MAX_BOUNDS,
} from '../Basemap/switchBasemapStyle';

/* India Boundary */
const INDIA_BOUNDARY_PMTS = `pmtiles://${(
  import.meta.env.VITE_REACT_INDIA_BOUNDARY_URL ||
  'https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev'
).replace(/\/$/, '')}/boundary/india_district_boundary.pmtiles`;
const INDIA_SOURCE_LAYER = 'zcta';

/* Color Ramp */
const THI_COLOR_RAMP = [
  '#2ECC71', // Comfortable (Green)
  '#A3E635', // Slight Heat
  '#FACC15', // Caution (Yellow)
  '#FB923C', // Extreme Caution (Orange)
  '#EF4444', // Danger (Red)
];

const COG_SOURCE_ID = 'thi-cog';
const COG_LAYER_ID = 'thi-cog-layer';
const INDIA_LAYER_ID = 'india-boundary-outline';
const INDIA_SOURCE_ID = 'india-boundary';

const INDIA_BOUNDS: [[number, number], [number, number]] = [
  [68.0, 7.5],
  [97.5, 37.5],
];
const MOBILE_INDIA_PADDING = { top: 20, right: 16, bottom: 72, left: 16 };
const MOBILE_MEDIA_QUERY = '(max-width: 768px)';

/* Component */
const HeatMapView = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const dispatch = useDispatch();

  const selectedTif = useSelector(selectSelectedTHILayer);
  const selectedTifRef = useRef(selectedTif);
  useEffect(() => {
    selectedTifRef.current = selectedTif;
  }, [selectedTif]);
  const isDrawerOpen = useSelector(selectIsDrawerOpen);

  const searchedLocation = useSelector(selectSearchedLocation);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const protocolRegistered = useRef(false);
  const clickMarkerRef = useRef<maplibregl.Marker | null>(null);

  const [cogMin, setCogMin] = useState<number | null>(null);
  const [cogMax, setCogMax] = useState<number | null>(null);
  // Sources can only be added after the style has loaded. In a tab opened in
  // the background the data arrives first, so the raster effect waits for this.
  const [styleReady, setStyleReady] = useState(false);

  const createLucideMarkerElement = () => {
    const el = document.createElement('div');
    el.innerHTML = ReactDOMServer.renderToString(
      <MapPin size={25} color="#ef4444" fill="#fff" />,
    );

    el.style.transform = 'translate(-50%, -100%)'; // tip touches location
    el.style.cursor = 'pointer';

    return el;
  };

  const createSearchedLocationMarkerElement = () => {
    return createLucideMarkerElement();
  };

  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.setMaxZoom(isMobile ? 12 : 6);
    mapRef.current.setMinZoom(isMobile ? 2.5 : 3.5);
  }, [isMobile]);

  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;

    if (!isDrawerOpen) {
      // Remove marker
      if (clickMarkerRef.current) {
        clickMarkerRef.current.remove();
        clickMarkerRef.current = null;
      }

      // Restore fit-to-screen India view
      map.fitBounds(INDIA_BOUNDS, {
        padding: window.matchMedia(MOBILE_MEDIA_QUERY).matches
          ? MOBILE_INDIA_PADDING
          : 40,
        duration: 600,
      });
    }
  }, [isDrawerOpen]);

  /* GET Pixel for Searched Location */
  const getPixelValueFromLatLng = async (
    lat: number,
    lng: number,
  ): Promise<number[] | null> => {
    if (!selectedTif) return null;

    try {
      const values = await locationValues(selectedTif, {
        latitude: lat,
        longitude: lng,
      });

      const pixelValues = Array.isArray(values)
        ? values.map((v) => Number(v))
        : [Number(values)];

      if (pixelValues.some((v) => isNaN(v))) {
        return null;
      }

      return pixelValues;
    } catch (err) {
      console.error('Error fetching pixel value:', err);
      return null;
    }
  };

  useEffect(() => {
    if (!searchedLocation || !mapRef.current) return;

    const { lat, lng, name } = searchedLocation;
    const map = mapRef.current;

    (async () => {
      const pixelValues = await getPixelValueFromLatLng(lat, lng);

      // Move map & add marker (SAME AS MAP CLICK)
      map.flyTo({ center: [lng + 2, lat], zoom: 5.5 });

      if (clickMarkerRef.current) {
        clickMarkerRef.current.remove();
      }

      clickMarkerRef.current = new maplibregl.Marker({
        element: createSearchedLocationMarkerElement(),
        anchor: 'bottom',
      })
        .setLngLat([lng, lat])
        .addTo(map);

      // Dispatch to Redux (same shape as click)
      dispatch(
        setHeatValuesOnClick({
          tif: selectedTif,
          coordinates: { lat, lng },
          pixelValues: pixelValues || [0],
          region_name: name,
        }),
      );

      dispatch(setIsDrawerOpen(true));
      dispatch(setIsLeftPanelOpen(false));
    })();
  }, [searchedLocation]);

  /* Register protocols once */
  useEffect(() => {
    if (protocolRegistered.current) return;

    maplibregl.addProtocol('pmtiles', new Protocol().tile);
    maplibregl.addProtocol('cog', cogProtocol);
    protocolRegistered.current = true;
  }, []);

  /* Initialize Base Map (ONCE) */
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const initialBasemap = isDark ? DARK_BASEMAP_STYLE : LIGHT_BASEMAP_STYLE;
    const initialIsMobile = window.matchMedia(MOBILE_MEDIA_QUERY).matches;

    const map = new maplibregl.Map({
      container: containerRef.current,
      maxBounds: MAP_MAX_BOUNDS,
      style: {
        ...initialBasemap,
      },
      center: [80.9629, 23.5937],
      zoom: 4,
      minZoom: initialIsMobile ? 2.5 : 3.5,
      maxZoom: initialIsMobile ? 12 : 6,
      attributionControl: false,
    });

    mapRef.current = map;
    map.once('style.load', () => setStyleReady(true));

    map.on('load', () => {
      map.setMaxBounds(MAP_MAX_BOUNDS);
      // Fit to India bounds (same as Statistics)
      map.fitBounds(INDIA_BOUNDS, {
        padding: window.matchMedia(MOBILE_MEDIA_QUERY).matches
          ? MOBILE_INDIA_PADDING
          : 40,
        duration: 0,
      });

      /* Loading Arc: India Boundary Layer (§2.1 + §2.2) */
      const boundaryStartTime = performance.now();
      let boundaryFinished = false;
      let boundaryLoadingStarted = false;
      let boundaryFrameCount = 0;
      let boundarySettleTimer: ReturnType<typeof setTimeout> | null = null;
      let boundarySafetyTimer: ReturnType<typeof setTimeout> | null = null;

      const boundaryDone = () => {
        if (boundaryFinished) return;
        boundaryFinished = true;
        if (boundarySafetyTimer) clearTimeout(boundarySafetyTimer);
        if (boundarySettleTimer) clearTimeout(boundarySettleTimer);
        map.off('dataloading', onBoundaryDataLoading);
        map.off('idle', onBoundaryIdle);
        const duration = performance.now() - boundaryStartTime;
        console.log(
          `[Performance] Boundary layer '${INDIA_SOURCE_ID}' loaded in ${duration.toFixed(0)}ms (including 2s settle)`,
        );
        dispatch(setIsMapLoading(false));
      };

      const boundaryDoneAfterSettle = () => {
        if (boundaryFinished) return;
        if (boundarySettleTimer) return;
        if (boundarySafetyTimer) clearTimeout(boundarySafetyTimer);
        boundarySettleTimer = setTimeout(boundaryDone, 2000);
      };

      // §2.1 fix: attach listeners BEFORE addSource/addLayer
      const onBoundaryDataLoading = (e: maplibregl.MapSourceDataEvent | maplibregl.MapStyleDataEvent) => {
        if (
          (e as maplibregl.MapSourceDataEvent).sourceId === INDIA_SOURCE_ID
        ) {
          boundaryLoadingStarted = true;
        }
      };
      map.on('dataloading', onBoundaryDataLoading);

      const onBoundaryIdle = () => {
        if (boundaryFinished) return;
        if (boundaryFrameCount < 2) return;
        if (map.areTilesLoaded()) boundaryDoneAfterSettle();
      };
      map.on('idle', onBoundaryIdle);

      // 90s safety fallback
      boundarySafetyTimer = setTimeout(boundaryDone, 90_000);

      dispatch(setIsMapLoading(true));

      // Add India Boundary on top
      map.addSource(INDIA_SOURCE_ID, {
        type: 'vector',
        url: INDIA_BOUNDARY_PMTS,
        minzoom: 0,
        maxzoom: 14,
      });
      map.addLayer({
        id: INDIA_LAYER_ID,
        type: 'line',
        source: INDIA_SOURCE_ID,
        'source-layer': INDIA_SOURCE_LAYER,
        paint: {
          'line-color': isDark ? '#fb923c' : '#c2410c',
          'line-width': 0.5,
        },
      });

      // §2.1 fix: 2-frame RAF check for cache-hit / synchronous path
      const checkBoundaryState = () => {
        boundaryFrameCount++;
        if (boundaryFrameCount < 2) {
          requestAnimationFrame(checkBoundaryState);
          return;
        }
        if (!boundaryLoadingStarted && map.areTilesLoaded()) {
          boundaryDoneAfterSettle();
        }
      };
      requestAnimationFrame(checkBoundaryState);
    });

    map.on('click', async (e) => {
      const currentTif = selectedTifRef.current;
      if (!currentTif) return;

      const lat = e.lngLat.lat;
      const lng = e.lngLat.lng;

      // Optional: move map & add marker
      map.flyTo({ center: [lng + 2, lat], zoom: 5.5 });

      // Add / move click marker
      if (clickMarkerRef.current) {
        clickMarkerRef.current.remove();
      }

      const markerEl = createLucideMarkerElement();

      clickMarkerRef.current = new maplibregl.Marker({
        element: markerEl,
        anchor: 'bottom',
      })
        .setLngLat([lng, lat])
        .addTo(map);

      try {
        // Run both async operations in parallel: reverse geocode + locationValues
        const [rawName, rasterValue] = await Promise.all([
          reverseGeocode(lat, lng),
          locationValues(currentTif, { latitude: lat, longitude: lng }),
        ]);

        // Convert raster value properly
        const pixelValues = Array.isArray(rasterValue)
          ? rasterValue.map((v) => Number(v))
          : [Number(rasterValue || 0)];

        if (pixelValues.some((v) => isNaN(v))) {
          map.getCanvas().style.cursor = '';
          return;
        }

        // Region name from reverse geocode display_name
        const region_name = rawName || 'Unknown location';

        const payload = {
          tif: currentTif,
          coordinates: { lat, lng },
          pixelValues,
          region_name,
        };

        // Dispatch data to Redux
        dispatch(setSearchedLocation(null));
        dispatch(setHeatValuesOnClick(payload));
        dispatch(setIsDrawerOpen(true));
        dispatch(setIsLeftPanelOpen(false));

        map.getCanvas().style.cursor = 'pointer';
      } catch (err) {
        console.error('Error during map click processing:', err);
        map.getCanvas().style.cursor = '';
      }
    });

    map.on('mousemove', async (e) => {
      const currentTif = selectedTifRef.current;
      if (!currentTif) return;

      try {
        const values = await locationValues(currentTif, {
          latitude: e.lngLat.lat,
          longitude: e.lngLat.lng,
        });

        /**
         * locationValues returns:
         * - number[] for multiband rasters
         * - number for single-band rasters
         */
        const pixelValues = Array.isArray(values)
          ? values.map((v) => Number(v))
          : [Number(values)];

        if (pixelValues.some((v) => isNaN(v))) {
          return;
        }

        // console.log('COG Hover', {
        //   lat: e.lngLat.lat,
        //   lng: e.lngLat.lng,
        //   pixelValues,
        // });

        dispatch(
          setHeatValuesOnMouseOver({
            lat: e.lngLat.lat,
            lng: e.lngLat.lng,
            pixelValues,
          }),
        );

        map.getCanvas().style.cursor = 'crosshair';
      } catch {
        // silently ignore to avoid console spam
        map.getCanvas().style.cursor = '';
      }
    });

    // Reset when exiting map region
    map.on('mouseout', () => {
      map.getCanvas().style.cursor = '';
    });

    return () => {
      clickMarkerRef.current?.remove();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  /* Handle Theme / Basemap Style Switch */
  const isFirstMount = useRef(true);
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    if (!mapRef.current) return;
    switchBasemapStyle(mapRef.current, isDark);

    const updateBoundaryColor = () => {
      if (mapRef.current?.getLayer(INDIA_LAYER_ID)) {
        mapRef.current.setPaintProperty(
          INDIA_LAYER_ID,
          'line-color',
          isDark ? '#fb923c' : '#c2410c',
        );
      }
    };
    updateBoundaryColor();
    mapRef.current.once('styledata', updateBoundaryColor);
  }, [isDark]);

  /* Load COG Min / Max on Selection */
  useEffect(() => {
    if (!selectedTif) return;

    let alive = true;

    (async () => {
      const { min, max } = await getTHIColorRange(selectedTif);
      if (!alive) return;

      setCogMin(min);
      setCogMax(max);
    })();

    return () => {
      alive = false;
    };
  }, [selectedTif]);

  /* Add / Update COG Raster Layer (middle) */
  useEffect(() => {
    if (
      !mapRef.current ||
      !styleReady ||
      !selectedTif ||
      cogMin == null ||
      cogMax == null
    )
      return;

    const map = mapRef.current;

    const rasterExpression = `cog://${selectedTif}#color:${JSON.stringify(
      THI_COLOR_RAMP,
    )},${cogMin},${cogMax},c`;

    // Remove previous layer/source if exists
    if (map.getLayer(COG_LAYER_ID)) map.removeLayer(COG_LAYER_ID);
    if (map.getSource(COG_SOURCE_ID)) map.removeSource(COG_SOURCE_ID);

    /* Loading Arc: COG Raster (§2.1 + §2.2) */
    const startTime = performance.now();
    let finished = false;
    let loadingStarted = false;
    let frameCount = 0;
    let settleTimer: ReturnType<typeof setTimeout> | null = null;
    let safetyTimer: ReturnType<typeof setTimeout> | null = null;

    const done = () => {
      if (finished) return;
      finished = true;
      if (safetyTimer) clearTimeout(safetyTimer);
      if (settleTimer) clearTimeout(settleTimer);
      map.off('dataloading', onDataLoading);
      map.off('idle', onIdle);
      const duration = performance.now() - startTime;
      console.log(
        `[Performance] COG raster layer '${COG_SOURCE_ID}' loaded in ${duration.toFixed(0)}ms (including 2s settle)`,
      );
      dispatch(setIsMapLoading(false));
    };

    const doneAfterSettle = () => {
      if (finished) return;
      if (settleTimer) return;
      if (safetyTimer) clearTimeout(safetyTimer);
      settleTimer = setTimeout(done, 2000);
    };

    // §2.1 fix: attach listeners BEFORE addSource/addLayer
    const onDataLoading = (e: maplibregl.MapSourceDataEvent | maplibregl.MapStyleDataEvent) => {
      if ((e as maplibregl.MapSourceDataEvent).sourceId === COG_SOURCE_ID) {
        loadingStarted = true;
      }
    };
    map.on('dataloading', onDataLoading);

    const onIdle = () => {
      if (finished) return;
      if (frameCount < 2) return;
      if (map.areTilesLoaded()) doneAfterSettle();
    };
    map.on('idle', onIdle);

    // 120s safety fallback for raster
    safetyTimer = setTimeout(done, 120_000);

    dispatch(setIsMapLoading(true));

    map.addSource(COG_SOURCE_ID, {
      type: 'raster',
      url: rasterExpression,
      tileSize: 512,
      maxzoom: 32,
    });

    const layerDef: maplibregl.RasterLayerSpecification = {
      id: COG_LAYER_ID,
      type: 'raster',
      source: COG_SOURCE_ID,
      paint: {
        'raster-opacity': 0.85,
        'raster-resampling': 'linear',
      },
    };

    // SAFELY control stacking order
    if (map.getLayer(INDIA_LAYER_ID)) {
      // Boundary exists to insert below it
      map.addLayer(layerDef, INDIA_LAYER_ID);
    } else {
      // Boundary not yet added to add normally
      map.addLayer(layerDef);
    }

    // §2.1 fix: 2-frame RAF check for cache-hit path
    const checkState = () => {
      frameCount++;
      if (frameCount < 2) {
        requestAnimationFrame(checkState);
        return;
      }
      if (!loadingStarted && map.areTilesLoaded()) {
        doneAfterSettle();
      }
    };
    requestAnimationFrame(checkState);

    return () => {
      // Cleanup: prevent stale done() from firing after unmount/re-run
      finished = true;
      if (safetyTimer) clearTimeout(safetyTimer);
      if (settleTimer) clearTimeout(settleTimer);
      map.off('dataloading', onDataLoading);
      map.off('idle', onIdle);
    };
  }, [selectedTif, cogMin, cogMax, styleReady]);

  /* Render */
  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
};

export default HeatMapView;
