/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */

import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import * as maplibregl from 'maplibre-gl';
import '../maplibreWorker';
import { Protocol } from 'pmtiles';
import 'maplibre-gl/dist/maplibre-gl.css';

import {
  setSelectedRegion,
  setSelectedRegionId,
} from '@/redux/slices/statesSlice';
import { stateBBox } from '../bbox';

import {
  Button,
  Card,
  CardContent,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui';
import { stateDetailsData } from '../stateDetailsData';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  getConfig,
  getDistrictList,
  getLocDetails,
  getMandalList,
} from '../Config';

interface MapSelectProps {
  setShowDialog: (open: boolean) => void;
}

const MapSelect: React.FC<MapSelectProps> = ({ setShowDialog }) => {
  const dispatch = useDispatch();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const protocolRegistered = useRef(false);

  const selectedFidRef = useRef<number | null>(null);

  const [search, setSearch] = useState('');
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [selectedStateID, setSelectedStateID] = useState<string | null>(null);

  const pmtilesUrl =
    'https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev/parameter-v2/Boundary/india_state_boundary.pmtiles';

  const indiaBounds: [[number, number], [number, number]] = [
    [68.0, 6.5],
    [97.5, 36.0],
  ];

  const stateNames = Object.keys(stateBBox);
  const filteredStates = stateNames.filter((name) =>
    name.toLowerCase().includes(search.toLowerCase())
  );

  // Highlight a state on the map (used when selecting from dropdown)
  const highlightStateOnMap = (stateName: string) => {
    const map = mapRef.current;
    if (!map) return;

    const sourceName = 'indiaStates';
    const sourceLayer = 'zcta';

    // Remove previous highlight
    if (selectedFidRef.current !== null) {
      map.setFeatureState(
        { source: sourceName, sourceLayer, id: selectedFidRef.current },
        { selected: false }
      );
    }

    // Find feature for this state
    const features = map.querySourceFeatures(sourceName, {
      sourceLayer,
    });

    const match = features.find(
      (f) => f.properties?.STNAME?.toUpperCase() === stateName.toUpperCase()
    );

    if (!match) return;

    const fid = match.properties?.fid;
    const rid = match.properties?.rid;
    selectedFidRef.current = fid;

    setSelectedStateID(rid);

    map.setFeatureState(
      { source: sourceName, sourceLayer, id: fid },
      { selected: true }
    );
  };

  // Initialize map
  useEffect(() => {
    if (!containerRef.current) return;

    // Cleanup old map
    if (mapRef.current) {
      try {
        mapRef.current.remove();
      } catch (e) {
        // Ignored
      }
      mapRef.current = null;
    }

    // Register pmtiles protocol once
    if (!protocolRegistered.current) {
      try {
        const pm = new Protocol();
        maplibregl.addProtocol('pmtiles', pm.tile);
      } catch (e) {
        console.warn('pmtiles protocol already registered:', e);
      }
      protocolRegistered.current = true;
    }

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: { version: 8, sources: {}, layers: [] },
      center: [78.9629, 20.5937],
      zoom: 3.5,
      minZoom: 3.5,
      maxZoom: 6,
      attributionControl: false,
    });

    mapRef.current = map;

    map.on('load', () => {
      map.addSource('indiaStates', {
        type: 'vector',
        url: `pmtiles://${pmtilesUrl}`,
      });

      const sourceName = 'indiaStates';
      const sourceLayer = 'zcta';

      let hoveredId: number | undefined;

      // Layers
      map.addLayer({
        id: 'state-fill',
        type: 'fill',
        source: sourceName,
        'source-layer': sourceLayer,
        paint: {
          'fill-color': [
            'case',

            // selected highlight
            ['boolean', ['feature-state', 'selected'], false],
            '#C47B55',

            // hover highlight
            ['boolean', ['feature-state', 'hover'], false],
            '#C47B55',

            // default
            '#E9E3D6',
          ],
          'fill-opacity': 1,
        },
      });

      map.addLayer({
        id: 'state-outline',
        type: 'line',
        source: sourceName,
        'source-layer': sourceLayer,
        paint: {
          'line-color': '#ffffff',
          'line-width': 1,
        },
      });

      // Hover handlers
      map.on('mousemove', 'state-fill', (e) => {
        if (!e.features?.length) return;

        const f = e.features[0];
        const fid = f.properties?.fid;
        if (!fid) return;

        if (hoveredId !== undefined) {
          map.setFeatureState(
            { source: sourceName, sourceLayer, id: hoveredId },
            { hover: false }
          );
        }

        hoveredId = fid;

        map.setFeatureState(
          { source: sourceName, sourceLayer, id: hoveredId },
          { hover: true }
        );

        map.getCanvas().style.cursor = 'pointer';
      });

      map.on('mouseleave', 'state-fill', () => {
        if (hoveredId !== undefined) {
          map.setFeatureState(
            { source: sourceName, sourceLayer, id: hoveredId },
            { hover: false }
          );
        }
        hoveredId = undefined;
        map.getCanvas().style.cursor = '';
      });

      // Select via CLICK
      map.on('click', 'state-fill', (e) => {
        if (!e.features?.length) return;

        const f = e.features[0];
        const stateName = f.properties?.STNAME;
        const fid = f.properties?.fid;
        const rid = f.properties?.rid;

        if (!fid || !stateName) return;

        // Remove previous highlight
        if (selectedFidRef.current !== null) {
          map.setFeatureState(
            { source: sourceName, sourceLayer, id: selectedFidRef.current },
            { selected: false }
          );
        }

        // Apply new highlight
        selectedFidRef.current = fid;

        map.setFeatureState(
          { source: sourceName, sourceLayer, id: fid },
          { selected: true }
        );

        // Update UI
        setSelectedState(stateName);
        setSelectedStateID(rid);

        // Auto zoom only on CLICK
        const bbox = stateBBox[stateName];
        if (bbox) {
          map.fitBounds(
            [
              [bbox[0], bbox[1]],
              [bbox[2], bbox[3]],
            ],
            { padding: 30, duration: 1000 }
          );
        }
      });

      // Start with full India
      map.fitBounds(indiaBounds, { padding: 20, duration: 0 });
    });

    return () => {
      try {
        mapRef.current?.remove();
      } catch (e) {
        // Ignored
      }
      mapRef.current = null;
    };
  }, []);

  const handleContinue = () => {
    // console.log('selectedState', selectedState);
    // console.log('selectedStateID', selectedStateID);

    // 1️⃣ Check for missing values first
    if (
      !selectedState ||
      selectedStateID === null ||
      selectedStateID === undefined
    ) {
      const missing = [];
      if (!selectedState) missing.push('State');
      if (selectedStateID === null || selectedStateID === undefined)
        missing.push('State ID');

      return toast.error('A region must be selected before you can continue.');
    }

    // 2️⃣ Check if selected state is allowed
    if (
      selectedState !== 'TELANGANA' &&
      selectedState !== 'GUJARAT' &&
      selectedState !== 'MAHARASHTRA' &&
      selectedState !== 'JHARKHAND' &&
      selectedState !== 'UTTARAKHAND'
    ) {
      return toast.error(
        'Only Gujarat, Jharkhand, Maharashtra, Telangana and Uttarakhand are available right now. Other states will be added soon.'
      );
    }

    // 3️⃣ Everything OK to dispatch & close dialog
    dispatch(setSelectedRegion(selectedState));
    dispatch(setSelectedRegionId(selectedStateID));
    setShowDialog(false);
  };

  const [configData, setConfigData] = useState<{
    config: any | null;
    districts: any | null;
    mandals: any | null;
    locDetails: {
      latnew: number;
      longnew: number;
    } | null;
  }>({
    config: null,
    districts: null,
    mandals: null,
    locDetails: null,
  });

  useEffect(() => {
    if (!selectedStateID) return;

    const config = getConfig(selectedStateID as any);
    const districts = getDistrictList(selectedStateID as any);
    const mandals = getMandalList(selectedStateID as any);
    const locDetails = getLocDetails(selectedStateID as any);

    setConfigData({
      config,
      districts,
      mandals,
      locDetails,
    });
  }, [selectedStateID]);

  const { config, districts, mandals, locDetails } = configData;

  // UI
  return (
    <div className="flex w-full h-full p-4 gap-4 bg-background">
      {/* LEFT: MAP */}
      <div className="w-1/2 h-full rounded-lg overflow-hidden shadow-sm border bg-white dark:bg-card dark:border-border">
        <div ref={containerRef} className="w-full h-full" />
      </div>

      {/* RIGHT: Card */}
      <Card className="w-1/2 h-full rounded-2xl shadow-md bg-[#F7F3EB] dark:bg-card flex flex-col p-0">
        <CardContent className="p-5 flex flex-col h-full text-foreground">
          {/* SEARCH BAR */}
          <div className="w-full flex items-center gap-2">
            <Select
              value={selectedState ?? ''}
              onValueChange={(value) => {
                setSelectedState(value);
                highlightStateOnMap(value);
              }}
            >
              <SelectTrigger className="w-full bg-white dark:bg-background dark:border-border">
                <SelectValue
                  placeholder="Select a State"
                  className="uppercase"
                />
              </SelectTrigger>

              <SelectContent className="p-0 bg-white dark:bg-popover">
                {/* SEARCH INPUT */}
                <div className="p-2">
                  <input
                    className="w-full h-9 rounded-md border border-border bg-background px-2 text-sm text-foreground focus:outline-none"
                    placeholder="Search state..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => {
                      e.stopPropagation();
                      if (e.key === 'Enter') e.preventDefault();
                    }}
                  />
                </div>

                {/* LIST */}
                <div className="max-h-60 overflow-y-auto thin-scrollbar">
                  {filteredStates.length === 0 ? (
                    <div className="py-2 px-3 text-sm text-muted-foreground">
                      No states found.
                    </div>
                  ) : (
                    filteredStates.map((name) => (
                      <SelectItem
                        key={name}
                        value={name}
                        className="uppercase"
                        tabIndex={-1}
                        autoFocus={false}
                      >
                        {name}
                      </SelectItem>
                    ))
                  )}
                </div>
              </SelectContent>
            </Select>

            {/* CLEAR BUTTON */}
            {selectedState && (
              <Button
                variant="ghost"
                size="sm"
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-muted"
                onClick={() => {
                  setSelectedState(null);
                  const map = mapRef.current;
                  const fid = selectedFidRef.current;
                  if (map && fid !== null) {
                    map.setFeatureState(
                      { source: 'indiaStates', sourceLayer: 'zcta', id: fid },
                      { selected: false }
                    );
                  }
                  selectedFidRef.current = null;
                  if (map) {
                    map.fitBounds(
                      [
                        [68.0, 6.5],
                        [97.5, 36.0],
                      ],
                      { padding: 20, duration: 500 }
                    );
                  }
                  setSearch('');
                }}
              >
                <X className="w-4 h-4 text-gray-600 dark:text-muted-foreground" />
              </Button>
            )}
          </div>

          {/* SELECTED STATE */}
          <div className="flex-1 mt-5 overflow-y-auto thin-scrollbar px-1 space-y-5 mb-4">
            <div>
              <h1 className="text-2xl font-semibold">
                {selectedState ? selectedState : 'No state selected'}
              </h1>

              <p className="text-gray-600 dark:text-muted-foreground text-sm mt-2 leading-relaxed">
                {selectedState
                  ? stateDetailsData[selectedState]
                  : 'Search or click on the map to select a state.'}
              </p>
            </div>

            {/* INFO CARDS */}
            {selectedState && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Card className="p-0 rounded-md bg-white dark:bg-muted">
                  <CardContent className="p-4 space-y-2 text-sm">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                      Region Details
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-muted-foreground">
                        State
                      </span>
                      <span className="font-medium">{config?.state}</span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-muted-foreground">
                        Region ID
                      </span>
                      <span className="font-medium">{config?.regionID}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="p-0 rounded-md bg-white dark:bg-muted">
                  <CardContent className="p-4 space-y-2 text-sm">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                      Administrative Units
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-muted-foreground">
                        Districts
                      </span>
                      <span className="font-semibold">
                        {districts?.features?.length ?? 0}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-gray-500 dark:text-muted-foreground">
                        Mandals
                      </span>
                      <span className="font-semibold">
                        {mandals?.features?.length ?? 0}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="sm:col-span-2 p-0 rounded-md bg-white dark:bg-muted">
                  <CardContent className="p-4 text-sm">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">
                      Geographic Center
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-gray-500 dark:text-muted-foreground">
                          Latitude
                        </span>
                        <span className="block font-mono font-medium">
                          {locDetails?.latnew}
                        </span>
                      </div>

                      <div>
                        <span className="text-gray-500 dark:text-muted-foreground">
                          Longitude
                        </span>
                        <span className="block font-mono font-medium">
                          {locDetails?.longnew}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* CONTINUE BUTTON */}
          <div className="mt-auto flex justify-center">
            <Button
              className="
                w-full p-5 rounded-full hover:cursor-pointer
                bg-[#C8784A] text-white font-semibold text-md
                hover:border hover:border-black hover:bg-white hover:text-black
                dark:hover:bg-background dark:hover:text-foreground dark:hover:border-border
              "
              onClick={handleContinue}
            >
              Continue
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MapSelect;
