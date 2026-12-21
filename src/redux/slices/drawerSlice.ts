/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice } from '@reduxjs/toolkit';

export interface DrawerState {
  isDrawerOpen: boolean;
  tileFormat: string;
  isLeftPanelOpen: boolean;
  isMapLoading: boolean;
  boundaryFormat: string;
  zStatForCustomShape: any | null;
  colorScale: null;
  showStartupDialog: null;
}

const initialState: DrawerState = {
  isDrawerOpen: false,
  tileFormat: 'Raster',
  isLeftPanelOpen: true,
  isMapLoading: false,
  boundaryFormat: 'DISTRICT',
  zStatForCustomShape: null,
  colorScale: null,
  showStartupDialog: null,
};

export const drawerSlice = createSlice({
  name: 'drawer',
  initialState,
  reducers: {
    setIsDrawerOpen: (state, action) => {
      state.isDrawerOpen = action.payload;
    },
    setTileFormat: (state, action) => {
      state.tileFormat = action.payload;
    },
    setIsLeftPanelOpen: (state, action) => {
      state.isLeftPanelOpen = action.payload;
    },

    setIsMapLoading: (state, action) => {
      state.isMapLoading = action.payload;
    },

    setBoundaryFormat: (state, action) => {
      state.boundaryFormat = action.payload;
    },

    // NEW REDUCER
    setZStatForCustomShape: (state, action) => {
      state.zStatForCustomShape = action.payload;
    },

    setShowStartupDialog: (state, action) => {
      state.showStartupDialog = action.payload;
    },
  },
});

export const {
  setIsDrawerOpen,
  setTileFormat,
  setIsLeftPanelOpen,
  setIsMapLoading,
  setBoundaryFormat,
  setZStatForCustomShape,
  setShowStartupDialog,
} = drawerSlice.actions;

export const selectIsDrawerOpen = (state: any) => state.drawer.isDrawerOpen;
export const selectTileFormat = (state: any) => state.drawer.tileFormat;

export const selectBoundaryFormat = (state: any) => state.drawer.boundaryFormat;

export const selectIsLeftPanelOpen = (state: any) =>
  state.drawer.isLeftPanelOpen;

export const selectIsMapLoading = (state: any) => state.drawer.isMapLoading;

// NEW SELECTOR
export const selectZStatForCustomShape = (state: any) =>
  state.drawer.zStatForCustomShape;

export const selectShowStartupDialog = (state: any) =>
  state.drawer.showStartupDialog;

export const drawerReducer = drawerSlice.reducer;
