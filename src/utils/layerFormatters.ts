/* eslint-disable @typescript-eslint/no-explicit-any */
export const getLayerIdForDPPDTrend = (
  selectedLayer: any,
  configDetails: any
) => {
  if (!selectedLayer?.layer_name || !configDetails) {
    return selectedLayer?.id;
  }

  const name = selectedLayer.layer_name.toUpperCase();

  // STRICT CHECK FOR SOIL_M_DEV
  if (name.includes('SOIL_M_DEV')) {
    if (configDetails.SOIL_M_DEV) {
      return configDetails.SOIL_M_DEV;
    }
  }

  // DEFAULT DPPD RULE
  if (name.includes('DPPD')) {
    const matchingKey = Object.keys(configDetails).find((key) =>
      name.includes(key.toUpperCase())
    );

    if (matchingKey && configDetails[matchingKey]) {
      return configDetails[matchingKey];
    }
  }

  // Otherwise use selectedLayer original ID
  return selectedLayer?.id;
};
