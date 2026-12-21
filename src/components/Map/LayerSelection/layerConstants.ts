export const THI_TIF_LAYERS = [
  {
    label: 'January 2025 (IMD)',
    url: 'https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev/livestock/data/THI_IMD_1km_2025-01-01.tif',
  },
  {
    label: 'February 2025 (IMD)',
    url: 'https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev/livestock/data/THI_IMD_1km_2025-02-01.tif',
  },
  {
    label: 'March 2025 (IMD)',
    url: 'https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev/livestock/data/THI_IMD_1km_2025-03-01.tif',
  },
  {
    label: 'April 2025 (IMD)',
    url: 'https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev/livestock/data/THI_IMD_1km_2025-04-01.tif',
  },
  {
    label: 'May 2025 (IMD)',
    url: 'https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev/livestock/data/THI_IMD_1km_2025-05-01.tif',
  },
  {
    label: 'June 2025 (IMD)',
    url: 'https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev/livestock/data/THI_IMD_1km_2025-06-01.tif',
  },
  {
    label: 'July 2025 (IMD)',
    url: 'https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev/livestock/data/THI_IMD_1km_2025-07-01.tif',
  },
  {
    label: 'August 2025 (IMD)',
    url: 'https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev/livestock/data/THI_IMD_1km_2025-08-01.tif',
  },
  {
    label: 'September 2025 (IMD)',
    url: 'https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev/livestock/data/THI_IMD_1km_2025-09-01.tif',
  },
  {
    label: 'October 2025 (IMD)',
    url: 'https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev/livestock/data/THI_IMD_1km_2025-10-01.tif',
  },
  {
    label: 'November 2025 (IMD)',
    url: 'https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev/livestock/data/THI_IMD_1km_2025-11-01.tif',
  },
  {
    label: 'December 2025 (IMD)',
    url: 'https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev/livestock/data/THI_IMD_1km_2025-12-01.tif',
  },
];

export type MonthlyItem = {
  label: string;
  url: string;
};

export type MonthlyEntries = Record<string, MonthlyItem>;
export type MonthlyDataMap = Record<string, MonthlyEntries>;

const generateDecember2025 = (): MonthlyEntries => {
  const days: MonthlyEntries = {};

  for (let d = 1; d <= 31; d++) {
    const day = String(d).padStart(2, '0');

    days[day] = {
      label: `${day} December 2025 Trend (IMD)`,
      url: `https://d3jnlkrsl22dlr.cloudfront.net/dicra-dev/livestock/data/trend/THI_IMD_1km_2025-12-${day}.tif`,
    };
  }

  return days;
};

export const monthlyData: MonthlyDataMap = {
  'December 2025 (IMD)': generateDecember2025(),
};
