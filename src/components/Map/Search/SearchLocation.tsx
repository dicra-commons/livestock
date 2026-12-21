/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from '@/components/ui/command';
import { MapPin, X } from 'lucide-react';

import { selectBoundaryFormat } from '@/redux/slices/drawerSlice';
import { selectSelectedRegionId } from '@/redux/slices/statesSlice';
import {
  setSelectedDistrictFromSearch,
  setSelectedMandalFromSearch,
} from '@/redux/slices/unsavedSlices';

import { getDistrictList, getMandalList } from '../Config';

function useDebounce<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

const SearchLocation = () => {
  const dispatch = useDispatch();

  const selectedRegionId = useSelector(selectSelectedRegionId) as number | null;
  const selectedBoundary = useSelector(selectBoundaryFormat) as
    | 'MANDAL'
    | 'DISTRICT'
    | null;

  const [query, setQuery] = useState('');
  const [selectedFeature, setSelectedFeature] = useState<any | null>(null);

  const debouncedQuery = useDebounce(query, 300);

  /* Clear on Region / Boundary Change */
  useEffect(() => {
    resetSelection();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedRegionId, selectedBoundary]);

  const resetSelection = () => {
    setQuery('');
    setSelectedFeature(null);

    if (selectedBoundary === 'MANDAL') {
      dispatch(setSelectedMandalFromSearch(null));
    } else {
      dispatch(setSelectedDistrictFromSearch(null));
    }
  };

  /* Load FeatureCollections */
  const featureCollection = useMemo(() => {
    if (!selectedRegionId) return null;

    return selectedBoundary === 'MANDAL'
      ? getMandalList(selectedRegionId)
      : getDistrictList(selectedRegionId);
  }, [selectedRegionId, selectedBoundary]);

  /* Normalize Features */
  const searchableItems = useMemo(() => {
    if (!featureCollection?.features) return [];

    return featureCollection.features.map((feature: any) => {
      const props = feature.properties;

      return {
        id: props.uid,
        name:
          selectedBoundary === 'MANDAL'
            ? props.mandal_name
            : props.district_name,
        secondary: selectedBoundary === 'MANDAL' ? props.district_name : null,
        feature,
      };
    });
  }, [featureCollection, selectedBoundary]);

  /* Filtered Results */
  const filteredItems = useMemo(() => {
    if (!debouncedQuery.trim()) return [];

    return searchableItems.filter((item: any) =>
      item.name.toLowerCase().includes(debouncedQuery.toLowerCase())
    );
  }, [debouncedQuery, searchableItems]);

  const openPopover =
    !selectedFeature && query.length > 0 && filteredItems.length > 0;

  /* Selection Handler */
  const handleSelect = (item: any) => {
    setSelectedFeature(item.feature);
    setQuery(item.name);

    if (selectedBoundary === 'MANDAL') {
      dispatch(setSelectedMandalFromSearch(item.feature));
    } else {
      dispatch(setSelectedDistrictFromSearch(item.feature));
    }
  };

  return (
    <Popover open={openPopover}>
      <PopoverTrigger asChild>
        <div className="relative w-full">
          <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground z-10" />

          <Input
            value={query}
            readOnly={!!selectedFeature}
            placeholder={
              selectedBoundary === 'MANDAL'
                ? 'Search Mandal...'
                : 'Search District...'
            }
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9 pr-9 cursor-text pb-1"
          />

          {selectedFeature && (
            <button
              type="button"
              onClick={resetSelection}
              className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </PopoverTrigger>

      {!selectedFeature && (
        <PopoverContent
          align="start"
          sideOffset={4}
          onOpenAutoFocus={(e) => e.preventDefault()}
          className="
            p-0
            w-[320px]
            max-h-[400px]
            overflow-y-auto
            overflow-x-hidden
            thin-scrollbar
          "
        >
          <Command shouldFilter={false}>
            <CommandEmpty>No results found.</CommandEmpty>

            <CommandGroup>
              {filteredItems.map((item: any) => (
                <CommandItem
                  key={item.id}
                  tabIndex={-1}
                  onMouseDown={(e) => e.preventDefault()}
                  onSelect={() => handleSelect(item)}
                >
                  <div className="flex flex-col">
                    <span className="font-medium">{item.name}</span>
                    {item.secondary && (
                      <span className="text-xs text-muted-foreground">
                        {item.secondary}
                      </span>
                    )}
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </Command>
        </PopoverContent>
      )}
    </Popover>
  );
};

export default SearchLocation;
