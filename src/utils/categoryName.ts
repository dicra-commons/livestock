export function getCategoryName(
  currentLayer: string,
  pixelValue: number,
  layerDescriptionId?: number
): string | null {
  const value = parseInt(String(pixelValue));

  /* LULC */
  if (currentLayer === 'LULC') {
    switch (value) {
      case 1:
        return 'water';
      case 2:
        return 'Trees';
      case 4:
        return 'Flooded Vegitation';
      case 5:
        return 'Crops';
      case 7:
        return 'Built Area';
      case 8:
        return 'Bare Ground';
      case 9:
        return 'Snow/Ice';
      case 10:
        return 'Clouds';
      case 11:
        return 'Rangeland';
      default:
        return null;
    }
  }

  /* crop_intensity */
  if (currentLayer === 'crop_intensity') {
    switch (value) {
      case 1:
        return 'Single Crop';
      case 2:
        return 'Double Crop';
      case 3:
        return 'Triple Crop';
      case 4:
        return 'Other LULC';
      default:
        return null;
    }
  }

  /* crop_land */
  if (currentLayer === 'crop_land') {
    switch (value) {
      case 1:
        return 'Cropland';
      case 2:
        return 'NonCropland';
      default:
        return null;
    }
  }

  /* crop_type */
  if (currentLayer === 'crop_type') {
    if (layerDescriptionId === 129 || layerDescriptionId === 207) {
      switch (value) {
        case 1:
          return 'Irrigated-DC-rice-rice';
        case 2:
          return 'Irrigated-DC-rice-pulses';
        case 3:
          return 'Irrigated-DC-pulses/maize-maize';
        case 4:
          return 'Irrigated-sugarcane';
        case 5:
          return 'Rainfed-DC-cotton-rice';
        case 6:
          return 'Rainfed-DC-sorghum-chickpea/fallow';
        case 7:
          return 'Rainfed-SC-rice-fallow';
        case 8:
          return 'Rainfed-SC_pigeonpea/groundnut';
        case 9:
          return 'Rainfed-SC-cotton/groundnut';
        case 10:
          return 'Rainfed-SC-pulses';
        case 11:
          return 'Rainfed-groundnut';
        case 12:
          return 'Mixed crops';
        case 13:
          return 'Other LULC';
        case 14:
          return 'Rangeland';
        default:
          return null;
      }
    }

    if (layerDescriptionId === 134) {
      switch (value) {
        case 1:
          return 'Irrigated-DC-rice-pulses';
        case 2:
          return 'Irrigated-TC-pulses/rice-rice';
        case 3:
          return 'Irrigated-DC-maize/potato-wheat';
        case 4:
          return 'Irrigated-sugarcane';
        case 5:
          return 'Irrigated-DC-pulses/maize-wheat';
        case 6:
          return 'Rainfed-supplemental-DC-cotton';
        case 7:
          return 'Rainfed-SC_pigeonpea/groundnut';
        case 8:
          return 'Rainfed-SC-cotton/groundnut';
        case 9:
          return 'Rainfed-SC-millet';
        case 10:
          return 'Rainfed-DC-sorghum-chickpea/fallow';
        case 11:
          return 'Rainfed-SC-pulses';
        case 12:
          return 'Rainfed-SC-rice-fallow';
        case 13:
          return 'Mixed crops';
        case 14:
          return 'Other LULC';
        default:
          return null;
      }
    }

    if (layerDescriptionId === 135) {
      switch (value) {
        case 1:
          return 'Irrigated-DC-rice-rice/pulses';
        case 2:
          return 'Irrigated-TC-pulses/rice-rice';
        case 3:
          return 'Irrigated-DC-pulses/maize-maize';
        case 4:
          return 'Rainfed-supplemental-DC-cotton';
        case 5:
          return 'Rainfed-SC_pigeonpea/groundnut';
        case 6:
          return 'Rainfed-SC-cotton/groundnut';
        case 7:
          return 'Rainfed-SC-millet';
        case 8:
          return 'Rainfed-DC-sorghum-chickpea/fallow';
        case 9:
          return 'Rainfed-SC-pulses';
        case 10:
          return 'Rainfed-SC-rice-fallow';
        case 11:
          return 'mixed crops';
        case 12:
          return 'Other LULC';
        default:
          return null;
      }
    }
  }

  /* crop_stress */
  if (currentLayer === 'crop_stress') {
    switch (value) {
      case 1:
        return 'No crop stress';
      case 2:
        return 'Mild stress';
      case 3:
        return 'Moderate stress';
      case 4:
        return 'Severe stress';
      case 5:
        return 'Cropland/cloud';
      case 6:
        return 'Water bodies';
      case 7:
        return 'Other LULC';
      default:
        return null;
    }
  }

  return null;
}
