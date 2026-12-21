/* eslint-disable @typescript-eslint/no-explicit-any */
export async function reverseGeocode(
  lat: number,
  lng: number,
  signal?: AbortSignal,
  fallbackName?: string
): Promise<string> {
  try {
    const url = `${import.meta.env.VITE_REACT_API_URL}place/reverse?lat=${lat}&lon=${lng}&limit=1&addressdetails=true`;
    const response = await fetch(url, {
      signal,
      headers: {
        'Accept-Language': 'en',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch from reverse geocode service');
    }

    const data = await response.json();
    if (data?.display_name) {
      return data.display_name;
    }

    if (data?.name) {
      return data.name;
    }

    return fallbackName || `(~${lat.toFixed(4)}, ${lng.toFixed(4)})`;
  } catch (error: any) {
    if (error?.name === 'AbortError') {
      throw error;
    }
    console.error('Reverse geocoding failed', error);
    return fallbackName || `(~${lat.toFixed(4)}, ${lng.toFixed(4)})`;
  }
}

/**
 * Clean region name to include only place + state (ignore country)
 */
export function cleanRegionName(name: string, state?: string): string {
  if (!name) return state || '';

  // Remove plus code patterns like "5P38+RV "
  const plusCodePattern = /^[A-Z0-9]{4,}\+[A-Z0-9]{2,}\s*/;
  let cleaned = name.replace(plusCodePattern, '').trim();

  // Remove leading commas and spaces
  cleaned = cleaned.replace(/^,\s*/, '');

  // Append state if provided and not already included
  if (state && !cleaned.includes(state)) {
    cleaned = `${cleaned}, ${state}`;
  }

  return cleaned;
}
