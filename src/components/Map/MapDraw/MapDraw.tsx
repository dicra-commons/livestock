/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import '../maplibreWorker';
import type { StyleSpecification } from 'maplibre-gl';
import MapboxDraw from '@mapbox/mapbox-gl-draw';
import '@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css';
import './MapDraw.css';

import {
  getCropFireLatestPoint,
  getLatestDate,
  getLayerPercentage,
  getLULCPercentage,
  getStatForCustomShape,
} from '@/api/ApiService';
import { selectLayerDetails } from '@/redux/slices/rasterSlice';
import { useDispatch, useSelector } from 'react-redux';

import {
  setIsDrawerOpen,
  setIsLeftPanelOpen,
  setZStatForCustomShape,
} from '@/redux/slices/drawerSlice';
// import { setCustomShapeGeojson } from '@/redux/slices/unsavedSlices';

// UI
import { Button } from '@/components/ui/button';
import { Pencil, Trash } from 'lucide-react';
import { percentageLayers } from '@/utils/layerPercentageTransform';
import {
  setAreaOfShapeInCustomBoundary,
  setCustomShapeGeojson,
} from '@/redux/slices/unsavedSlices';
import toast from 'react-hot-toast';
import { selectSelectedRegionId } from '@/redux/slices/statesSlice';
import { getLocDetails } from '../Config';
import geojsonArea from '@mapbox/geojson-area';
import { useTheme } from '@/hooks/use-theme';

const LIGHT_BASEMAP_TILES = [
  'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
];

const DARK_BASEMAP_TILES = [
  'https://a.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}.png',
  'https://b.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}.png',
  'https://c.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}.png',
  'https://d.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}.png',
];

export default function MapDraw() {
  const { theme } = useTheme();

  const isDark = theme === 'dark';

  const dispatch = useDispatch();
  const reduxLayerDetails = useSelector(selectLayerDetails);

  const [activeTool, setActiveTool] = useState<'draw' | 'delete' | null>(null);
  const [latestDateFromApi, setLatestDateFromApi] = useState(null);

  const deleteTimeoutRef = useRef<any>(null);
  const drawRef = useRef<MapboxDraw | null>(null);

  const regionSelectedID = useSelector(selectSelectedRegionId);

  const [centerLatLong, setCenterLatLong] = useState({
    lat: regionSelectedID === 5 ? 22.67 : 18.1124,
    long: regionSelectedID === 5 ? 71.57 : 79.0193,
  });

  const getDrawStyles = (isDark: boolean) => [
    {
      id: 'gl-draw-polygon-fill',
      type: 'fill',
      filter: ['all', ['==', '$type', 'Polygon'], ['!=', 'mode', 'static']],
      paint: {
        'fill-color': '#E5872F',
        'fill-opacity': isDark ? 0.35 : 0.25,
      },
    },
    {
      id: 'gl-draw-polygon-stroke-active',
      type: 'line',
      filter: ['all', ['==', '$type', 'Polygon'], ['!=', 'mode', 'static']],
      paint: {
        'line-color': isDark ? '#FFD6A5' : '#E5872F',
        'line-width': 2,
      },
    },
    {
      id: 'gl-draw-polygon-and-line-vertex-active',
      type: 'circle',
      filter: ['all', ['==', 'meta', 'vertex'], ['!=', 'mode', 'static']],
      paint: {
        'circle-radius': 5,
        'circle-color': isDark ? '#FFD6A5' : '#E5872F',
      },
    },
  ];

  useEffect(() => {
    if (!regionSelectedID) return;

    const locDetails = getLocDetails(regionSelectedID);
    // console.log('locDetails', locDetails);

    if (locDetails) {
      setCenterLatLong((prev) => ({
        ...prev,
        lat: locDetails.latnew,
        long: locDetails.longnew,
      }));
    }

    // fetchLayers.current(selectedStateId);
  }, [regionSelectedID]);

  // CRITICAL PATCH - STORE FRESH VALUES IN REFS
  const layerDetailsRef = useRef<any>(null);
  const latestDateRef = useRef<any>(null);

  // keep latest redux layerDetails in a ref
  useEffect(() => {
    layerDetailsRef.current = reduxLayerDetails;
  }, [reduxLayerDetails]);

  // keep latest date in a ref
  useEffect(() => {
    latestDateRef.current = latestDateFromApi;
  }, [latestDateFromApi]);

  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  const [message, setMessage] = useState(
    'Select the polygon icon to start drawing'
  );

  const getButtonClasses = (isActive: boolean) =>
    `
      h-12 w-12 p-0 rounded-xl 
      backdrop-blur-xl bg-white/40 
      border shadow-xl
      flex items-center justify-center hover:cursor-pointer
      ${isActive ? 'border-black' : 'border-white/30 hover:bg-white/30'}
    `;

  // Fetch Latest Date
  const fetchLatestDate = async () => {
    try {
      const res = await getLatestDate(reduxLayerDetails?.id);

      if (res?.status === 200) {
        setLatestDateFromApi(res?.data);
      }
    } catch (e) {
      // Ignored
    }
  };

  useEffect(() => {
    fetchLatestDate();
  }, [reduxLayerDetails?.id]);

  // MAP INITIALIZATION
  useEffect(() => {
    if (!mapContainer.current) return;

    const esriGrayStyle: StyleSpecification = {
      version: 8,
      sources: {
        esriGray: {
          type: 'raster',
          tiles: isDark ? DARK_BASEMAP_TILES : LIGHT_BASEMAP_TILES,
          tileSize: 256,
          attribution: '© ESRI',
        },
      },
      layers: [
        {
          id: 'esri-gray-layer',
          type: 'raster',
          source: 'esriGray',
        },
      ],
    };

    mapRef.current = new maplibregl.Map({
      container: mapContainer.current,
      style: esriGrayStyle,
      center: [centerLatLong?.long, centerLatLong?.lat],
      zoom: 6,
      minZoom: 3.5,
      maxZoom: 6,
    });

    const map = mapRef.current;

    // const draw = new MapboxDraw({
    //   displayControlsDefault: false,
    //   controls: { polygon: true, trash: true },
    // });

    drawRef.current = new MapboxDraw({
      displayControlsDefault: false,
      controls: { polygon: true, trash: true },
      styles: getDrawStyles(isDark),
    });

    map.addControl(drawRef.current, 'top-right');
    // maplibre-gl v6 types only permit its own event names; mapbox-gl-draw
    // emits draw.* through the same emitter.
    const mapDraw = map as unknown as {
      on(type: string, listener: (e: any) => void): void;
    };

    // DRAW MODE CHANGE
    mapDraw.on('draw.modechange', (e) => {
      if (e.mode === 'draw_polygon') {
        setMessage('Double click the last point to complete draw');
      } else {
        setMessage('Select the polygon icon to start drawing');
      }
    });

    // DRAW CREATE
    mapDraw.on('draw.create', async (e) => {
      dispatch(setIsLeftPanelOpen(false));
      const geometry = e.features?.[0]?.geometry;
      const currentLayer = layerDetailsRef.current;

      // Debug
      // console.log('currentLayer =', currentLayer);

      if (!geometry || !currentLayer) return;

      // Normalize layer_name safely
      const layerKey = String(currentLayer.layer_name || '')
        .trim()
        .toLowerCase();

      const isPercentageLayer = percentageLayers.includes(layerKey);

      // console.log(
      //   'layerKey =',
      //   layerKey,
      //   'isPercentageLayer =',
      //   isPercentageLayer
      // );
      if (geometry && geometry.type === 'Polygon') {
        const area = geojsonArea.geometry(geometry) / 1_000_000;
        // console.log('sq km):', area.toFixed(2));

        dispatch(setAreaOfShapeInCustomBoundary(area));
      }
      try {
        if (currentLayer?.layer_name === 'FIREEV') {
          const payload = {
            layer_id: currentLayer.id,
            geojson: geometry,
            enddate: reduxLayerDetails?.last_updated,
            startdate: '2021-01-01',
          };

          // console.log('payload', payload);

          try {
            const res = await getCropFireLatestPoint(payload);
            // console.log('res', res);

            if (res?.status === 200 && res.data) {
              dispatch(setZStatForCustomShape(res.data[1]));
              dispatch(setCustomShapeGeojson(e));
              dispatch(setIsDrawerOpen(true));
              setMessage('Polygon created');
            } else {
              toast.error('No data available for the given date range.');
            }
          } catch (e) {
            // Ignored
          }

          return;
        }

        //LULC LAYER
        if (currentLayer?.layer_name === 'LULC') {
          const payload = {
            layer_id: currentLayer.id,
            geojson: geometry,
          };

          // console.log('payload in LULC==>', payload);

          const res = await getLULCPercentage(payload);
          // console.log('res', res);

          if (res?.status === 200 && res.data.code === 200) {
            dispatch(setZStatForCustomShape(res.data));
            dispatch(setCustomShapeGeojson(e));
            dispatch(setIsDrawerOpen(true));
            setMessage('Polygon created');
          }

          return;
        }

        // NORMAL LAYERS
        if (!isPercentageLayer) {
          const payload = {
            date: latestDateRef.current,
            geojson: geometry,
            layer_id: currentLayer.id,
          };

          const res = await getStatForCustomShape(payload);

          if (res?.status === 200 && res.data.code === 200) {
            dispatch(setZStatForCustomShape(res.data.stat));
            dispatch(setCustomShapeGeojson(e));
            dispatch(setIsDrawerOpen(true));
            setMessage('Polygon created');
          }

          return;
        }

        // PERCENTAGE LAYERS
        const payload = {
          layer_name: layerKey,
          geojson: geometry,
          layer_id: currentLayer.id,
        };

        // console.log('Calling getTrendForVector for', payload);

        const res = await getLayerPercentage(payload);

        if (res?.status === 200 && res.data.code === 200) {
          dispatch(setZStatForCustomShape(res.data));
          dispatch(setCustomShapeGeojson(e));
          dispatch(setIsDrawerOpen(true));
          setMessage('Polygon created');
        }
      } catch (err) {
        // Ignored
      }
    });

    // DRAW UPDATE
    mapDraw.on('draw.update', () => {
      setMessage('Polygon updated');
      // console.log('Polygon updated:', e.features[0]);
    });

    // DRAW DELETE
    mapDraw.on('draw.delete', () => {
      setMessage('Polygon removed');

      setTimeout(() => {
        setMessage('Select the polygon icon to start drawing');
      }, 1000);

      setActiveTool('delete');

      if (deleteTimeoutRef.current) clearTimeout(deleteTimeoutRef.current);
      deleteTimeoutRef.current = setTimeout(() => setActiveTool(null), 1000);
    });

    return () => map.remove();
  }, [reduxLayerDetails?.id, regionSelectedID]);

  // FETCH DRAW INSTANCE
  const getDrawInstance = () => {
    if (!mapRef.current) return null;
    return (mapRef.current as any)._controls.find(
      (c: any) => c instanceof MapboxDraw
    );
  };

  // CHANGE BASEMAP ON THEME TOGGLE
  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;

    if (drawRef.current) {
      map.removeControl(drawRef.current);
      drawRef.current = null;
    }

    // ADD NEW DRAW WITH CORRECT STYLES
    drawRef.current = new MapboxDraw({
      displayControlsDefault: false,
      controls: { polygon: true, trash: true },
      styles: getDrawStyles(isDark),
    });

    map.addControl(drawRef.current, 'top-right');

    const applyBaseMap = () => {
      if (map.getLayer('base-map-layer')) {
        map.removeLayer('base-map-layer');
      }

      if (map.getSource('baseMap')) {
        map.removeSource('baseMap');
      }

      map.addSource('baseMap', {
        type: 'raster',
        tiles: isDark ? DARK_BASEMAP_TILES : LIGHT_BASEMAP_TILES,
        tileSize: 256,
      });

      map.addLayer({
        id: 'base-map-layer',
        type: 'raster',
        source: 'baseMap',
      });
    };

    if (map.isStyleLoaded()) {
      applyBaseMap();
    } else {
      map.once('style.load', applyBaseMap);
    }

    return () => {
      map.off('style.load', applyBaseMap);
    };
  }, [isDark]);

  // UI + BUTTONS + MAP
  return (
    <div className="relative w-full h-full rounded-lg">
      {/* Instruction Message */}
      <div
        className="
          absolute top-4 left-1/2 -translate-x-1/2 z-20
          backdrop-blur-xl

          bg-background/70
          border border-border
          shadow-xl

          dark:bg-[#7A7A7A]/80
          dark:border-white/20
          dark:shadow-[0_8px_25px_rgba(0,0,0,0.35)]

          rounded-md px-6 py-3
          text-base font-semibold
          text-foreground
          tracking-wide
        "
      >
        {message}
      </div>

      {/* Right-side Buttons */}
      <div
        className="
        absolute top-1/2 right-4 -translate-y-1/2 z-30 
        flex flex-col gap-4
      "
      >
        <Button
          variant="ghost"
          onClick={() => {
            const draw = getDrawInstance();
            if (draw) {
              draw.changeMode('draw_polygon');
              setMessage('Double click the last point to complete draw');
              setActiveTool('draw');
            }
          }}
          className={`
            ${getButtonClasses(activeTool === 'draw')}
            text-foreground
            hover:bg-muted
            dark:hover:bg-white/10
          `}
        >
          <Pencil size={20} color="#E5872F" />
        </Button>

        {/* Delete Polygon */}
        <Button
          variant="ghost"
          onClick={() => {
            const draw = getDrawInstance();
            if (draw) {
              draw.trash();
              setMessage('Polygon removed');
              setActiveTool('delete');

              if (deleteTimeoutRef.current)
                clearTimeout(deleteTimeoutRef.current);

              deleteTimeoutRef.current = setTimeout(
                () => setActiveTool(null),
                1000
              );
            }
          }}
          className={`
            ${getButtonClasses(activeTool === 'delete')}
            text-foreground
            hover:bg-muted
            dark:hover:bg-white/10
          `}
        >
          <Trash size={20} color="#E5872F" />
        </Button>
      </div>

      <div className="w-full h-full" ref={mapContainer} />
    </div>
  );
}
