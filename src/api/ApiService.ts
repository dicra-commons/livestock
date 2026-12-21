/* eslint-disable @typescript-eslint/no-explicit-any */
import ApiHelper from './ApiHelper';

export const getAllRegions = () => {
  return ApiHelper.get(`${import.meta.env.VITE_REACT_API_URL}getallregion`);
};

export const getAllLayersConfig = (data: any) => {
  return ApiHelper.getWithHeadersAndData(
    `${import.meta.env.VITE_REACT_API_URL}getlayerconfig?regionid=${data}`,
    data,
  );
};

export const getRasterURL = (data: any) => {
  return ApiHelper.getWithHeadersAndData(
    `${import.meta.env.VITE_REACT_API_URL}getrastorurl?layerid=${data}`,
    data,
  );
};

export const getVectorURL = (data: any) => {
  return ApiHelper.getWithHeadersAndData(
    `${import.meta.env.VITE_REACT_API_URL}currentvector?layer_id=${
      data.layer_id
    }&admbound=${data.admbound}`,
    data,
  );
};

export const getTrendForVector = (data: any) => {
  return ApiHelper.postWithData(
    `${import.meta.env.VITE_REACT_API_URL}gettrendzarr`,
    data,
  );
};

export const getTrendForRaster = (data: any) => {
  return ApiHelper.postWithData(
    `${import.meta.env.VITE_REACT_API_URL}gettpointrendzarr`,
    data,
  );
};

export const getRankOfDistrict = (data: any) => {
  return ApiHelper.getWithData(
    `${import.meta.env.VITE_REACT_API_URL}districts-rank?name=${
      data?.name
    }&layer_name=${data.layer_name}`,
  );
};

export const getRankOfSubDistrict = (data: any) => {
  return ApiHelper.getWithData(
    `${import.meta.env.VITE_REACT_API_URL}subdistricts-rank?name=${
      data?.name
    }&layer_name=${data.layer_name}`,
  );
};

export const getRankingIndex = (data: any) => {
  return ApiHelper.postWithData(
    `${import.meta.env.VITE_REACT_API_URL}rankings`,
    data,
  );
};

export const getStatForCustomShape = (data: any) => {
  return ApiHelper.postWithData(
    `${import.meta.env.VITE_REACT_API_URL}getzstat`,
    data,
  );
};

export const getLatestDate = (data: any) => {
  return ApiHelper.getWithData(
    `${import.meta.env.VITE_REACT_API_URL}getlatestdate?layerid=${data}`,
  );
};

export const getLayerPercentage = (data: any) => {
  return ApiHelper.postWithData(
    `${import.meta.env.VITE_REACT_API_URL}getlayerpercentage`,
    data,
  );
};

export const getLULCPercentage = (data: any) => {
  return ApiHelper.postWithData(
    `${import.meta.env.VITE_REACT_API_URL}getlulcareapercentage`,
    data,
  );
};

export const getAvailableDatesForLayers = (data: any) => {
  return ApiHelper.getWithData(
    `${import.meta.env.VITE_REACT_API_URL}getblobdate?layer_id=${
      data?.layer_id
    }&layer_type=${data.layer_type}`,
    data,
  );
};

export const getAvailableLayersForCompare = (data: any) => {
  return ApiHelper.postWithData(
    `${import.meta.env.VITE_REACT_API_URL}getcompairurl`,
    data,
  );
};
export const getCropFire = (data: any) => {
  return ApiHelper.getWithData(
    `${import.meta.env.VITE_REACT_API_URL}cropfire?layer_id=${data}`,
  );
};

export const getWareHouse = (data: any) => {
  return ApiHelper.getWithData(
    `${import.meta.env.VITE_REACT_API_URL}warehouses?layer_id=${data}`,
  );
};

export const getCropFireLatestPoint = (data: any) => {
  return ApiHelper.postWithData(
    `${import.meta.env.VITE_REACT_API_URL}cropfiregetpoint`,
    data,
  );
};

export const getCropFireLatestTrend = (data: any) => {
  return ApiHelper.postWithData(
    `${import.meta.env.VITE_REACT_API_URL}cropfireeventstrend`,
    data,
  );
};

export const getTHITrendForecast = (data: any) => {
  return ApiHelper.postWithData(
    `${import.meta.env.VITE_REACT_API_URL}thi-forecast`,
    data,
  );
};

export const getTHITrendData = (data: any) => {
  return ApiHelper.postWithData(
    `${import.meta.env.VITE_REACT_API_URL}thi-trend`,
    data,
  );
};

export const getLivestockCountData = (data: any) => {
  return ApiHelper.postWithData(
    `${import.meta.env.VITE_REACT_API_URL}livestock-census`,
    data,
  );
};

export const getLatestTHILayer = () => {
  return ApiHelper.getWithData(
    `${import.meta.env.VITE_REACT_API_URL}thi-latest-date`,
  );
};
