import * as maplibregl from 'maplibre-gl';
// Vite bundles the worker into one hashed file. Without this, maplibre 6 looks
// for maplibre-gl-worker.mjs next to the bundle, which does not exist, and the
// style never finishes loading (no basemap, no vector layers).
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

maplibregl.setWorkerUrl(workerUrl);
