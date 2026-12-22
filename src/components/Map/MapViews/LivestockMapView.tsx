/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */

'use client';

import { useEffect, useRef } from 'react';
import * as maplibregl from 'maplibre-gl';
import { useMediaQuery } from 'react-responsive';
import '../maplibreWorker';
import { Protocol } from 'pmtiles';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useTheme } from '@/hooks/use-theme';
import { useDispatch, useSelector } from 'react-redux';
import {
  setSelectedRegionFromMap,
  selectSearchedLocation,
} from '@/redux/slices/unsavedSlices';
import {
  setIsDrawerOpen,
  setIsLeftPanelOpen,
  selectIsDrawerOpen,
  setIsMapLoading,
} from '@/redux/slices/drawerSlice';

// import { MapPin } from 'lucide-react';
// import ReactDOMServer from 'react-dom/server';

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
const INDIA_BOUNDARY_SOURCE_LAYER = 'zcta';
const INDIA_BOUNDARY_SOURCE_ID = 'indiaBoundary';

const DISTRICT_FILL_ID = 'district-fill';
const DISTRICT_BOUNDARY_ID = 'district-boundary';

const INDIA_BOUNDS: [[number, number], [number, number]] = [
  [68.0, 7.5],
  [97.5, 37.5],
];
const MOBILE_INDIA_PADDING = { top: 20, right: 16, bottom: 72, left: 16 };
const MOBILE_MEDIA_QUERY = '(max-width: 768px)';

/* Component */
const LivestockMapView = () => {
  const { theme } = useTheme();
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const dispatch = useDispatch();

  const isDark = theme === 'dark';

  const clickedFid = useRef<number | null>(null);

  const searchedLocation = useSelector(selectSearchedLocation);
  const isDrawerOpen = useSelector(selectIsDrawerOpen);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const protocolRegistered = useRef(false);
  const clickMarkerRef = useRef<maplibregl.Marker | null>(null);

  // const createSearchedLocationMarkerElement = () => {
  //   const el = document.createElement('div');
  //   el.innerHTML = ReactDOMServer.renderToString(
  //     <MapPin size={25} color="#fff" fill="#ef4444" />,
  //   );

  //   el.style.transform = 'translate(-50%, -100%)';
  //   el.style.cursor = 'pointer';

  //   return el;
  // };

  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.setMaxZoom(isMobile ? 12 : 6);
    mapRef.current.setMinZoom(isMobile ? 2.5 : 3.5);
  }, [isMobile]);

  /* Handle Drawer Close - Remove Marker & Restore View */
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

      if (map.getLayer('district-highlight')) {
        map.setFilter('district-highlight', ['==', ['get', 'fid'], -1]);
      }
      clickedFid.current = null;
    }
  }, [isDrawerOpen]);

  /* Handle Searched Location */
  useEffect(() => {
    if (!searchedLocation || !mapRef.current) return;

    const { lat, lng, name } = searchedLocation;
    const map = mapRef.current;

    // Extract district name and state name
    const parts = name.split(',').map((p: string) => p.trim());
    const districtName = parts[0];
    const stateName = parts.length > 1 ? parts[1] : '';

    // Fly to searched location (with center offset for drawer, same as click handler)
    map.flyTo({ center: [lng + 1, lat], zoom: 5.5 });

    const applyDistrictFeature = (featureProps: any) => {
      if (!featureProps) return;
      if (featureProps.fid != null) {
        clickedFid.current = Number(featureProps.fid);
        map.setFilter('district-highlight', [
          '==',
          ['get', 'fid'],
          clickedFid.current,
        ]);
      }

      dispatch(setSelectedRegionFromMap(featureProps));
      dispatch(setIsDrawerOpen(true));
      dispatch(setIsLeftPanelOpen(false));
    };

    const findAndSelectFeature = () => {
      // 1. Try querying source features by dtname
      const sourceFeatures = map.querySourceFeatures(INDIA_BOUNDARY_SOURCE_ID, {
        sourceLayer: INDIA_BOUNDARY_SOURCE_LAYER,
      });

      let matchingFeature = sourceFeatures.find((feature: any) => {
        const featureDistrictName = feature.properties?.dtname?.trim();
        return featureDistrictName?.toLowerCase() === districtName.toLowerCase();
      });

      // 2. Try querying rendered features at the location point
      if (!matchingFeature) {
        const point = map.project([lng, lat]);
        const renderedFeatures = map.queryRenderedFeatures(point, {
          layers: [DISTRICT_FILL_ID],
        });
        if (renderedFeatures && renderedFeatures.length > 0) {
          matchingFeature = renderedFeatures[0];
        }
      }

      if (matchingFeature && matchingFeature.properties) {
        applyDistrictFeature(matchingFeature.properties);
        return true;
      }

      return false;
    };

    // Try immediately
    const foundImmediately = findAndSelectFeature();

    if (!foundImmediately) {
      // If tiles at new coordinates are still loading, wait for idle/sourcedata
      let attempted = false;
      const onTileLoad = () => {
        if (attempted) return;
        const success = findAndSelectFeature();
        if (success) {
          attempted = true;
          map.off('idle', onTileLoad);
          map.off('sourcedata', onTileLoad);
        }
      };

      map.on('idle', onTileLoad);
      map.on('sourcedata', onTileLoad);

      // Fallback: if after 1s no feature found, set region props directly so stats load
      const timeout = setTimeout(() => {
        if (!attempted) {
          attempted = true;
          map.off('idle', onTileLoad);
          map.off('sourcedata', onTileLoad);

          const fallbackProps = {
            dtname: districtName,
            stname: stateName || districtName,
          };
          dispatch(setSelectedRegionFromMap(fallbackProps));
          dispatch(setIsDrawerOpen(true));
          dispatch(setIsLeftPanelOpen(false));
        }
      }, 1000);

      return () => {
        clearTimeout(timeout);
        map.off('idle', onTileLoad);
        map.off('sourcedata', onTileLoad);
      };
    }
  }, [searchedLocation]);

  /* Register protocols once */
  useEffect(() => {
    if (protocolRegistered.current) return;

    try {
      maplibregl.addProtocol('pmtiles', new Protocol().tile);
    } catch (e) {
      console.warn('pmtiles protocol already registered:', e);
    }
    protocolRegistered.current = true;
  }, []);

  /* Initialize Base Map (ONCE) */
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Signal that map + boundary tiles are starting to load
    dispatch(setIsMapLoading(true));

    const initialBasemap = isDark ? DARK_BASEMAP_STYLE : LIGHT_BASEMAP_STYLE;
    const initialIsMobile = window.matchMedia(MOBILE_MEDIA_QUERY).matches;

    const map = new maplibregl.Map({
      container: containerRef.current,
      maxBounds: MAP_MAX_BOUNDS,
      style: {
        ...initialBasemap,
        sources: {
          ...initialBasemap.sources,
          [INDIA_BOUNDARY_SOURCE_ID]: {
            type: 'vector',
            url: INDIA_BOUNDARY_PMTS,
            minzoom: 0,
            maxzoom: 14,
          },
        },
        layers: [
          ...(initialBasemap.layers || []),
          {
            id: DISTRICT_FILL_ID,
            type: 'fill',
            source: INDIA_BOUNDARY_SOURCE_ID,
            'source-layer': INDIA_BOUNDARY_SOURCE_LAYER,
            paint: {
              'fill-color': '#2ECC71',
              'fill-opacity': 1,
            },
          },
          {
            id: DISTRICT_BOUNDARY_ID,
            type: 'line',
            source: INDIA_BOUNDARY_SOURCE_ID,
            'source-layer': INDIA_BOUNDARY_SOURCE_LAYER,
            paint: {
              'line-color': isDark ? '#fb923c' : '#c2410c',
              'line-width': 0.5,
            },
          },
        ],
      },
      center: [78.4867, 17.385],
      zoom: 4.5,
      minZoom: initialIsMobile ? 2.5 : 3.5,
      maxZoom: initialIsMobile ? 12 : 6,
      attributionControl: false,
    });

    mapRef.current = map;

    map.on('load', () => {
      map.setMaxBounds(MAP_MAX_BOUNDS);

      /* Loading Arc: India Boundary tiles (§2.1 + §2.2) */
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
          `[Performance] Boundary layer '${INDIA_BOUNDARY_SOURCE_ID}' loaded in ${duration.toFixed(0)}ms (including 2s settle)`,
        );
        dispatch(setIsMapLoading(false));
      };

      const doneAfterSettle = () => {
        if (finished) return;
        if (settleTimer) return;
        if (safetyTimer) clearTimeout(safetyTimer);
        settleTimer = setTimeout(done, 2000);
      };

      // §2.1 fix: attach listeners BEFORE adding the highlight layer
      // (indiaBoundary source is already in the style; dataloading fires
      //  for any ongoing tile fetches on that source)
      const onDataLoading = (e: maplibregl.MapSourceDataEvent | maplibregl.MapStyleDataEvent) => {
        if (
          (e as maplibregl.MapSourceDataEvent).sourceId ===
          INDIA_BOUNDARY_SOURCE_ID
        ) {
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

      // 90s safety fallback for vector
      safetyTimer = setTimeout(done, 90_000);

      // Ensure source exists before adding highlight layer
      if (!map.getSource(INDIA_BOUNDARY_SOURCE_ID)) {
        map.addSource(INDIA_BOUNDARY_SOURCE_ID, {
          type: 'vector',
          url: INDIA_BOUNDARY_PMTS,
          minzoom: 0,
          maxzoom: 14,
        });
      }

      if (!map.getLayer(DISTRICT_FILL_ID)) {
        map.addLayer({
          id: DISTRICT_FILL_ID,
          type: 'fill',
          source: INDIA_BOUNDARY_SOURCE_ID,
          'source-layer': INDIA_BOUNDARY_SOURCE_LAYER,
          paint: {
            'fill-color': '#2ECC71',
            'fill-opacity': 1,
          },
        });
      }

      if (!map.getLayer(DISTRICT_BOUNDARY_ID)) {
        map.addLayer({
          id: DISTRICT_BOUNDARY_ID,
          type: 'line',
          source: INDIA_BOUNDARY_SOURCE_ID,
          'source-layer': INDIA_BOUNDARY_SOURCE_LAYER,
          paint: {
            'line-color': isDark ? '#fb923c' : '#c2410c',
            'line-width': 0.5,
          },
        });
      }

      // Add highlight layer (filter-only, no extra tile fetch)
      if (!map.getLayer('district-highlight')) {
        map.addLayer({
          id: 'district-highlight',
          type: 'fill',
          source: INDIA_BOUNDARY_SOURCE_ID,
          'source-layer': INDIA_BOUNDARY_SOURCE_LAYER,
          paint: {
            'fill-color': '#ff0000',
            'fill-opacity': 0.6,
          },
          filter: ['==', ['get', 'fid'], -1],
        });
      }

      // Fit to India bounds
      map.fitBounds(INDIA_BOUNDS, {
        padding: window.matchMedia(MOBILE_MEDIA_QUERY).matches
          ? MOBILE_INDIA_PADDING
          : 40,
        duration: 0,
      });

      // §2.1 fix: 2-frame RAF check for cache-hit / synchronous path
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
    });

    // Cursor change on hover
    map.on('mouseenter', DISTRICT_FILL_ID, () => {
      map.getCanvas().style.cursor = 'pointer';
    });

    map.on('mouseleave', DISTRICT_FILL_ID, () => {
      map.getCanvas().style.cursor = '';
    });

    // Click handler for district fill layer
    map.on('click', DISTRICT_FILL_ID, (e: any) => {
      // console.log('District Fill Click Event:', e.features);

      if (e?.features && e.features.length > 0) {
        const featureProps = e.features[0].properties;
        const lngLat = e.lngLat;

        if (!featureProps) return;

        clickedFid.current = Number(featureProps.fid);

        // Highlight clicked
        map.setFilter('district-highlight', [
          '==',
          ['get', 'fid'],
          clickedFid.current,
        ]);

        // Fly to clicked location
        map.flyTo({ center: [lngLat.lng + 1, lngLat.lat], zoom: 5.5 });

        dispatch(setSelectedRegionFromMap(featureProps));
        dispatch(setIsDrawerOpen(true));
        dispatch(setIsLeftPanelOpen(false));
      }
    });

    // Click handler for district boundary layer
    map.on('click', DISTRICT_BOUNDARY_ID, (e: any) => {
      // Click handler placeholder
      console.log(e);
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
      if (mapRef.current?.getLayer(DISTRICT_BOUNDARY_ID)) {
        mapRef.current.setPaintProperty(
          DISTRICT_BOUNDARY_ID,
          'line-color',
          isDark ? '#fb923c' : '#c2410c',
        );
      }
    };
    updateBoundaryColor();
    mapRef.current.once('styledata', updateBoundaryColor);
  }, [isDark]);

  /* Render */
  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
};

export default LivestockMapView;
