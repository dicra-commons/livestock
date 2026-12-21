/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface StatesSliceState {
  selectedDistrictFromSearch: string | null;
  selectedMandalFromSearch: string | null;

  customShapeGeojson: null;
  fireEventsGeojson: null;

  pointerMapData: null;

  dateFromLayerPanel: null;
  colorRamp: string[];
  onlyDppdColorRamp: string[];
  otherDppdColorRamp: string[];

  areaOfShapeInCustomBoundary: null;

  totalRankingIndex: null;

  searchedLocation: null;

  selectedRegionFromMap: null;
}

const initialState: StatesSliceState = {
  selectedRegionFromMap: null,
  searchedLocation: null,
  totalRankingIndex: null,
  selectedDistrictFromSearch: null,
  selectedMandalFromSearch: null,
  customShapeGeojson: null,
  fireEventsGeojson: null,
  pointerMapData: null,
  dateFromLayerPanel: null,
  areaOfShapeInCustomBoundary: null,
  colorRamp: [
    '#fafa6e',
    '#bdea75',
    '#86d780',
    '#54c18a',
    '#23aa8f',
    '#00918d',
    '#007882',
    '#1f5f70',
    '#2a4858',
  ],
  onlyDppdColorRamp: [
    '#006837',
    '#1A9850',
    '#66BD63',
    '#A6D96A',
    '#D9EF8B',
    '#FFFFBF',
    '#FEE08B',
    '#FDAE61',
    '#F46D43',
    '#D73027',
    '#A50026',
  ],
  otherDppdColorRamp: [
    '#A50026',
    '#D73027',
    '#F46D43',
    '#FDAE61',
    '#FEE08B',
    '#FFFFBF',
    '#D9EF8B',
    '#A6D96A',
    '#66BD63',
    '#1A9850',
    '#006837',
  ],
};

export const statesSlice = createSlice({
  name: 'unsaved',
  initialState,
  reducers: {
    setSelectedRegionFromMap: (state, action: PayloadAction<any>) => {
      state.selectedRegionFromMap = action.payload;
    },

    setSearchedLocation: (state, action: PayloadAction<any>) => {
      state.searchedLocation = action.payload;
    },

    setTotalRankingIndex: (state, action: PayloadAction<any>) => {
      state.totalRankingIndex = action.payload;
    },

    setSelectedDistrictFromSearch: (
      state,
      action: PayloadAction<string | null>
    ) => {
      state.selectedDistrictFromSearch = action.payload;
    },

    setSelectedMandalFromSearch: (
      state,
      action: PayloadAction<string | null>
    ) => {
      state.selectedMandalFromSearch = action.payload;
    },

    setCustomShapeGeojson: (state, action) => {
      state.customShapeGeojson = action.payload;
    },

    setFireEventsGeojson: (state, action) => {
      state.fireEventsGeojson = action.payload;
    },

    setPointerMapData: (state, action) => {
      state.pointerMapData = action.payload;
    },

    setDateFromLayerPanel: (state, action) => {
      state.dateFromLayerPanel = action.payload;
    },

    setColorRamp: (state, action) => {
      state.colorRamp = action.payload;
    },

    setOnlyDppdColorRamp: (state, action) => {
      state.onlyDppdColorRamp = action.payload;
    },

    setOtherDppdColorRamp: (state, action) => {
      state.otherDppdColorRamp = action.payload;
    },

    setAreaOfShapeInCustomBoundary: (state, action) => {
      state.areaOfShapeInCustomBoundary = action.payload;
    },
  },
});

export const {
  setSelectedRegionFromMap,
  setSearchedLocation,
  setSelectedDistrictFromSearch,
  setSelectedMandalFromSearch,
  setCustomShapeGeojson,
  setFireEventsGeojson,
  setPointerMapData,
  setDateFromLayerPanel,
  setColorRamp,
  setOnlyDppdColorRamp,
  setOtherDppdColorRamp,
  setAreaOfShapeInCustomBoundary,
  setTotalRankingIndex,
} = statesSlice.actions;

// SELECTORS
export const selectSelectedRegionFromMap = (state: any) =>
  state.unsaved.selectedRegionFromMap;

export const selectSearchedLocation = (state: any) =>
  state.unsaved.searchedLocation;

export const selectTotalRankingIndex = (state: any) =>
  state.unsaved.totalRankingIndex;

export const selectSelectedDistrictFromSearch = (state: any) =>
  state.unsaved.selectedDistrictFromSearch;

export const selectSelectedMandalFromSearch = (state: any) =>
  state.unsaved.selectedMandalFromSearch;

export const selectCustomShapeGeojson = (state: any) =>
  state.unsaved.customShapeGeojson;

export const selectFireEventsGeojson = (state: any) =>
  state.unsaved.fireEventsGeojson;

export const selectPointerMapData = (state: any) =>
  state.unsaved.pointerMapData;

export const selectDateFromLayerPanel = (state: any) =>
  state.unsaved.dateFromLayerPanel;

export const selectColorRamp = (state: any) => state.unsaved.colorRamp;

export const selectOnlyDppdColorRamp = (state: any) =>
  state.unsaved.onlyDppdColorRamp;

export const selectOtherDppdColorRamp = (state: any) =>
  state.unsaved.otherDppdColorRamp;

export const selectAreaOfShapeInCustomBoundary = (state: any) =>
  state.unsaved.areaOfShapeInCustomBoundary;

export const unsavedReducer = statesSlice.reducer;
