/* eslint-disable @typescript-eslint/no-explicit-any */

const modules: any = import.meta.glob('./states/*.ts', {
  eager: true,
});

// Export buckets
export const configs: Record<number, any> = {};
export const districts: Record<number, any> = {};
export const mandals: Record<number, any> = {};
export const locDetails: Record<number, any> = {};

// Loop over imported modules
for (const path in modules) {
  const mod = modules[path];
  const cfg = mod.default; // <-- important: config file exports ONLY default

  if (!cfg?.regionID) {
    console.warn('Missing regionID in:', path);
    continue;
  }

  const id = cfg.regionID;

  // Extract PERSISTED CONFIG ONLY
  configs[id] = {
    state: cfg.state,
    regionID: cfg.regionID,
    stateImg: cfg.stateImg || null,

    NDVI_DPPD: cfg.NDVI_DPPD,
    SOIL_M_DEV: cfg.SOIL_M_DEV,
    NO2_DPPD: cfg.NO2_DPPD,
    LAI_DPPD: cfg.LAI_DPPD,
    LST_DPPD: cfg.LST_DPPD,
    PM25_DPPD: cfg.PM25_DPPD,
    NDWI_DPPD: cfg.NDWI_DPPD,
    crop_type: cfg.crop_type ?? null,
  };

  // Extract BOUNDARY FILES
  districts[id] = cfg.districtList;
  mandals[id] = cfg.mandalList;

  // Extract LOCATION DETAILS
  locDetails[id] = {
    latnew: cfg.latnew,
    longnew: cfg.longnew,
    locpointerltlng: cfg.locpointerltlng,

    loaderlatvector: cfg.loaderlatvector,
    loaderlngvector: cfg.loaderlngvector,
    loaderlatraster: cfg.loaderlatraster,
    loaderlngraster: cfg.loaderlngraster,
  };
}

// Export utilities
export const getConfig = (id: number) => configs[id] || null;
export const getDistrictList = (id: number) => districts[id] || null;
export const getMandalList = (id: number) => mandals[id] || null;
export const getLocDetails = (id: number) => locDetails[id] || null;

// Default export if needed
export default {
  getConfig,
  getDistrictList,
  getMandalList,
  getLocDetails,
};
