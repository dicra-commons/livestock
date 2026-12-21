/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import { Input } from '@/components/ui/input';
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandEmpty,
} from '@/components/ui/command';
import { MapPin, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectSearchedLocation,
  setSearchedLocation,
} from '@/redux/slices/unsavedSlices';

interface OSMResult {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
  name?: string;
  country_code?: string;
  county?: string;
  state?: string;
  city?: string;
  address?: {
    country_code?: string;
    state_district?: string;
    county?: string;
    state?: string;
    city?: string;
    district?: string;
  };
  type?: string;
  class?: string;
}

interface OSMLocationSearchProps {
  onlyDistrict?: boolean;
}

export function OSMLocationSearch({
  onlyDistrict = false,
}: OSMLocationSearchProps) {
  const dispatch = useDispatch();
  const searchedLocation = useSelector(selectSearchedLocation);

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<OSMResult[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState<OSMResult | null>(null);

  /* HELPER: CHECK IF DISTRICT
  --*/
  const isDistrictLevel = (place: OSMResult): boolean => {
    // Check district keys
    const hasDistrictAddress = !!(
      place.address?.state_district ||
      place.address?.county ||
      place.address?.district ||
      place.county
    );

    // Type/class combinations for districts
    const isDistrictType =
      place.type === 'administrative' || place.class === 'boundary';

    // Check if display_name suggests district level
    // Districts typically have 3-4 parts: District, State, Country (and sometimes pincode)
    const nameParts = place.display_name.split(',').map((p) => p.trim());
    const isLikelyDistrict = nameParts.length <= 4;

    return hasDistrictAddress || (isDistrictType && isLikelyDistrict);
  };

  /* SEARCH (DEBOUNCED + INDIA ONLY)
  --*/
  useEffect(() => {
    // Stop searching when selection exists
    if (selectedPlace) return;

    if (!query) {
      setOpen(false);
      setResults([]);
      return;
    }

    // Open dropdown immediately on typing
    setOpen(true);

    if (query.length < 3) {
      setResults([]);
      return;
    }

    const controller = new AbortController();

    const timeout = setTimeout(async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `${import.meta.env.VITE_REACT_API_URL}place/search?q=${encodeURIComponent(
            query,
          )}&limit=10&country_code=in`,
          {
            signal: controller.signal,
            headers: {
              'Accept-Language': 'en',
            },
          },
        );

        if (!res.ok) {
          throw new Error('Failed to fetch location search results');
        }

        const json = await res.json();
        const data: OSMResult[] = Array.isArray(json)
          ? json
          : Array.isArray(json?.data)
            ? json.data
            : [];

        // Extra safety: ensure India only
        let indiaOnly = data.filter(
          (item) =>
            item.address?.country_code?.toLowerCase() === 'in' ||
            item.country_code?.toLowerCase() === 'in' ||
            item.display_name?.toLowerCase().includes('india'),
        );

        // Filter to districts only if prop is enabled
        if (onlyDistrict) {
          indiaOnly = indiaOnly.filter(isDistrictLevel);
        }

        setResults(indiaOnly.slice(0, 10));
      } catch (err) {
        if ((err as any)?.name !== 'AbortError') {
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    }, 100);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query, selectedPlace, onlyDistrict]);

  /* SELECT HANDLER
  --*/

  const getPlaceAndState = (displayName: string): string => {
    const parts = displayName.split(',').map((p) => p.trim());

    if (parts.length === 1) return parts[0];

    const place = parts[0];

    // Filter out country and pincode
    const filtered = parts.filter(
      (p) => p.toLowerCase() !== 'india' && !/^\d{6}$/.test(p),
    );

    if (filtered.length <= 1) return place;

    const state = filtered[filtered.length - 1];

    if (state.toLowerCase() !== place.toLowerCase()) {
      return `${place}, ${state}`;
    } else if (filtered.length > 2) {
      return `${place}, ${filtered[filtered.length - 2]}`;
    }

    return place;
  };

  const onSelectPlace = (place: OSMResult) => {
    const formattedName = getPlaceAndState(place.display_name);

    setSelectedPlace(place);
    setQuery(formattedName);
    setOpen(false);

    dispatch(
      setSearchedLocation({
        name: place.display_name,
        lat: Number(place.lat),
        lng: Number(place.lon),
      }),
    );
  };

  /* CLEAR SELECTION
  --*/
  const clearSelection = () => {
    setSelectedPlace(null);
    setQuery('');
    setResults([]);
    setOpen(false);
  };

  useEffect(() => {
    if (searchedLocation === null) {
      clearSelection();
    }
  }, [searchedLocation]);

  return (
    <div className="relative w-full max-w-md">
      {/* INPUT */}
      <div className="relative">
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedPlace(null);
          }}
          placeholder={onlyDistrict ? 'Search district…' : 'Search location…'}
          aria-label={onlyDistrict ? 'Search district' : 'Search location'}
          className="h-10 pr-9"
        />

        {/* CLEAR ICON */}
        {selectedPlace && (
          <button
            onClick={clearSelection}
            className="
              absolute right-2 top-1/2 -translate-y-1/2
              rounded-sm p-1
              text-muted-foreground
              hover:bg-muted
              transition
            "
            aria-label="Clear location"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* DROPDOWN */}
      {open && !selectedPlace && (
        <div className="absolute z-50 mt-2 w-full rounded-md border bg-popover shadow-lg">
          <Command>
            <CommandList>
              {/* LOADING STATE */}
              {loading && (
                <div className="flex items-center justify-center py-6 gap-2 text-muted-foreground">
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: '50%',
                      border: '1.5px solid currentColor',
                      borderTopColor: 'transparent',
                      animation: 'osm-spin 0.8s linear infinite',
                      flexShrink: 0,
                    }}
                  />
                  <style>{`@keyframes osm-spin{to{transform:rotate(360deg)}}`}</style>
                  <span className="text-sm">
                    {onlyDistrict
                      ? 'Searching districts…'
                      : 'Searching locations…'}
                  </span>
                </div>
              )}

              {/* EMPTY STATE */}
              {!loading && results.length === 0 && query.length >= 3 && (
                <CommandEmpty>
                  <span role="status">
                    {onlyDistrict
                      ? 'No districts found in India'
                      : 'No locations found in India'}
                  </span>
                </CommandEmpty>
              )}

              {/* RESULTS */}
              {!loading && results.length > 0 && (
                <CommandGroup>
                  {results.map((place) => (
                    <CommandItem
                      key={place.place_id}
                      onSelect={() => onSelectPlace(place)}
                      className="flex items-start gap-2"
                    >
                      <MapPin className="mt-0.5 h-4 w-4 text-muted-foreground" />
                      <span className="text-sm leading-snug">
                        {place.display_name}
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}
            </CommandList>
          </Command>
        </div>
      )}
    </div>
  );
}
