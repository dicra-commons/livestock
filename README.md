# DiCRA Livestock Dashboard

Map dashboard for heat stress and climate risk to livestock in India, based on the Temperature Humidity Index (THI) and the livestock census.
Live at [dicra.nabard.org/livestock](https://dicra.nabard.org/livestock/).

## Features

- Daily heat impact map with a seven day outlook
- Climate risk by district
- Livestock census statistics in tables and charts
- THI trend for any place on the map

## Architecture

```mermaid
flowchart LR
    user[Browser] --> app[React app]
    app -->|THI dates, forecast, trend, census| api[DiCRA API]
    app -->|Cloud Optimized GeoTIFF, PMTiles| data[Object storage behind a CDN]
    etl[ETL pipelines] -->|daily THI from ERA5-Land and GFS| data
    api --> db[(PostgreSQL)]
    api --> data
```

The app is a static single page application. The ETL pipelines write the THI rasters and time series every day, the API reports the latest date and the values, and the map reads the raster files straight from storage.

| Folder | What it holds |
|---|---|
| `src/pages/HeatImpact` | heat impact map and side panel |
| `src/pages/ClimateRisk` | climate risk map and side panel |
| `src/pages/Statistics` | census tables and charts |
| `src/components/Map` | map views, drawing, legends and basemaps |
| `src/redux` | store and slices |
| `src/api` | API client |

## Technology stack

| Area | Used |
|---|---|
| Language | TypeScript 5.9 |
| Framework | React 19, React Router 7 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4, Radix UI, Lucide icons |
| State | Redux Toolkit, redux-persist |
| Maps | MapLibre GL JS 6, PMTiles, maplibre-cog-protocol, geotiff.js, Mapbox GL Draw |
| Charts and tables | ApexCharts, Recharts, TanStack Table |
| Data | axios, jose, Day.js, Papa Parse |

## Run it locally

You need Node.js 22 or 20.19 and later.

```bash
npm install
npm run dev
```

The API encrypts some of its responses. Put the shared key in `.env.local`, which is not committed:

```
VITE_REACT_JOSE_KEY=<the same value as JOSE_KEY in the API>
```

## Build

There are two build targets, each with its own committed settings file that holds public addresses only.

```bash
npm run build:prod       # reads .env.production, writes dist/
npm run build:preprod    # reads .env.preprod, writes dist-preprod/
```

Each build ends with `scripts/check-build.mjs`, which stops when a required setting is missing or when the output belongs to the other target.
To host your own copy, change the addresses in the settings files and the base path in `package.json`, and replace the analytics IDs in `index.html` with your own.

## Licence

The code is under the [MIT licence](LICENSE). Names, logos, fonts and third party data keep their own terms.
