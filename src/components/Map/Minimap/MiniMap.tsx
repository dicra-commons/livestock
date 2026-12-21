import { useEffect, useRef } from 'react';
import * as maplibregl from 'maplibre-gl';
import '../maplibreWorker';
import { LngLatBounds } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

type MiniMapProps = {
  feature?: GeoJSON.Feature | GeoJSON.FeatureCollection | null;
};

export default function MiniMap({ feature }: MiniMapProps) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstance = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || !feature) return;

    // Destroy old map instance
    if (mapInstance.current) {
      mapInstance.current.remove();
    }

    const emptyStyle: maplibregl.StyleSpecification = {
      version: 8,
      name: 'empty',
      sources: {},
      layers: [],
    };

    const map = new maplibregl.Map({
      container: mapRef.current,
      style: emptyStyle,
      interactive: false,
      attributionControl: false,
      zoom: 5,
      minZoom: 3.5,
      maxZoom: 6,
      center: [0, 0],
    });

    mapInstance.current = map;

    map.on('load', () => {
      const featureData =
        feature.type === 'FeatureCollection' ? feature.features[0] : feature;

      if (!featureData) return;

      map.addSource('mini', {
        type: 'geojson',
        data: featureData,
      });

      // FILL
      map.addLayer({
        id: 'mini-fill',
        type: 'fill',
        source: 'mini',
        paint: {
          'fill-color': '#C47B55',
          'fill-opacity': 0.7,
        },
      });

      // OUTLINE
      map.addLayer({
        id: 'mini-line',
        type: 'line',
        source: 'mini',
        paint: {
          'line-color': '#8B8073',
          'line-width': 1,
        },
      });

      // FIT BOUNDS
      const bounds = new LngLatBounds();
      const geom = featureData.geometry;

      if (geom.type === 'Polygon') {
        geom.coordinates[0].forEach(([lng, lat]) => bounds.extend([lng, lat]));
      }

      if (geom.type === 'MultiPolygon') {
        geom.coordinates.forEach((poly) =>
          poly[0].forEach(([lng, lat]) => bounds.extend([lng, lat]))
        );
      }

      map.fitBounds(bounds, {
        padding: 5,
        duration: 0,
      });
    });
  }, [feature]);

  return (
    <div
      ref={mapRef}
      style={{
        width: 150,
        height: 100,
        borderRadius: 8,
        overflow: 'hidden',
      }}
    />
  );
}
