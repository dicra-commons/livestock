/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice } from '@reduxjs/toolkit';

export interface RasterState {
  selectedTHILayer: any;
  heatIndexDetails: any;
  heatValuesOnMouseOver: { value: number };
  heatValuesOnClick: any;

  selectedDateValue: any;
}

const initialState: RasterState = {
  selectedTHILayer: null,
  heatIndexDetails: {},
  heatValuesOnMouseOver: { value: 0 },
  heatValuesOnClick: null,
  selectedDateValue: null,
};

export const rasterSlice = createSlice({
  name: 'heatIndex',
  initialState,
  reducers: {
    setSelectedTHILayer: (state, action) => {
      state.selectedTHILayer = action.payload;
    },

    setHeatIndexDetails: (state, action) => {
      state.heatIndexDetails = action.payload;
    },
    setHeatValuesOnMouseOver: (state, action) => {
      state.heatValuesOnMouseOver = { value: action.payload };
    },
    setHeatValuesOnClick: (state, action) => {
      state.heatValuesOnClick = action.payload;
    },

    setSelectedDateValue: (state, action) => {
      state.selectedDateValue = action.payload;
    },
  },
});

export const {
  setHeatIndexDetails,
  setHeatValuesOnMouseOver,
  setHeatValuesOnClick,
  setSelectedTHILayer,
  setSelectedDateValue,
} = rasterSlice.actions;

export const selectSelectedTHILayer = (state: any) =>
  state.heatIndex.selectedTHILayer;

export const selectHeatIndexDetails = (state: any) =>
  state.heatIndex.heatIndexDetails;
export const selectHeatValuesOnMouseOver = (state: any) =>
  state.heatIndex.heatValuesOnMouseOver;
export const selectHeatValuesOnClick = (state: any) =>
  state.heatIndex.heatValuesOnClick;

export const selectSelectedDateValue = (state: any) =>
  state.heatIndex.selectedDateValue;

export const heatIndexReducer = rasterSlice.reducer;
