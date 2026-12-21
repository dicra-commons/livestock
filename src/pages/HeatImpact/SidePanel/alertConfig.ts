export type HeatAlertKey =
  | 'SEVERE'
  | 'MODERATE'
  | 'SEMI_MODERATE'
  | 'MILD'
  | 'NO_STRESS';

export interface HeatAlertData {
  key: HeatAlertKey;
  label: string;
  badge: string;
  ring: string;
}

export const HEAT_ALERT_CONFIG: Record<
  HeatAlertKey,
  {
    label: string;
    badge: string;
    ring: string;
  }
> = {
  SEVERE: {
    label: 'SEVERE',
    badge: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    ring: 'border-red-600 text-red-600 dark:border-red-500 dark:text-red-400',
  },

  MODERATE: {
    label: 'MODERATE',
    badge:
      'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
    ring: 'border-orange-500 text-orange-500 dark:border-orange-400 dark:text-orange-300',
  },

  SEMI_MODERATE: {
    label: 'SEMI-MODERATE',
    badge:
      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    ring: 'border-yellow-500 text-yellow-600 dark:border-yellow-400 dark:text-yellow-300',
  },

  MILD: {
    label: 'MILD',
    badge: 'bg-lime-100 text-lime-800 dark:bg-lime-900/30 dark:text-lime-300',
    ring: 'border-lime-500 text-lime-600 dark:border-lime-400 dark:text-lime-300',
  },

  NO_STRESS: {
    label: 'NO STRESS',
    badge:
      'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300',
    ring: 'border-emerald-500 text-emerald-600 dark:border-emerald-400 dark:text-emerald-300',
  },
};

export function getHeatAlert(pixelValue: number) {
  let alertKey: HeatAlertKey;

  if (pixelValue > 85) {
    alertKey = 'SEVERE';
  } else if (pixelValue >= 81) {
    alertKey = 'MODERATE';
  } else if (pixelValue >= 76) {
    alertKey = 'SEMI_MODERATE';
  } else if (pixelValue >= 70) {
    alertKey = 'MILD';
  } else {
    alertKey = 'NO_STRESS';
  }

  const heatIndex = round(pixelValue);

  return {
    alertKey,
    heatIndex,
    ...HEAT_ALERT_CONFIG[alertKey],
  };
}

/* Helper */
function round(val: number) {
  return Number(val.toFixed(1));
}
