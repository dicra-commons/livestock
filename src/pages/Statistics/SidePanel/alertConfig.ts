export type HeatAlertKey =
  | 'EXTREME'
  | 'HIGH'
  | 'WARNING'
  | 'MODERATE'
  | 'NORMAL';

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
  EXTREME: {
    label: 'EXTREME RISK',
    badge: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    ring: 'border-red-600 text-red-600 dark:border-red-500 dark:text-red-400',
  },

  HIGH: {
    label: 'HIGH RISK',
    badge:
      'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
    ring: 'border-orange-500 text-orange-500 dark:border-orange-400 dark:text-orange-300',
  },

  WARNING: {
    label: 'WARNING',
    badge:
      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    ring: 'border-yellow-500 text-yellow-600 dark:border-yellow-400 dark:text-yellow-300',
  },

  MODERATE: {
    label: 'MODERATE',
    badge: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    ring: 'border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-300',
  },

  NORMAL: {
    label: 'NORMAL',
    badge:
      'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300',
    ring: 'border-emerald-500 text-emerald-600 dark:border-emerald-400 dark:text-emerald-300',
  },
};

export const rankingIndexDummy = [
  {
    name: 'Hyderabad',
    rank: 1,
    uid: 'TSD0030',
  },
  {
    name: 'Karimnagar',
    rank: 2,
    uid: 'TSD0006',
  },
  {
    name: 'Nizamabad',
    rank: 3,
    uid: 'TSD0014',
  },
  {
    name: 'Rajanna Sircilla',
    rank: 4,
    uid: 'TSD0016',
  },
  {
    name: 'Medchal Malkajgiri',
    rank: 5,
    uid: 'TSD0028',
  },
  {
    name: 'Kamareddy',
    rank: 6,
    uid: 'TSD0005',
  },
  {
    name: 'Warangal Urban',
    rank: 7,
    uid: 'TSD0022',
  },
  {
    name: 'Medak',
    rank: 8,
    uid: 'TSD0010',
  },
  {
    name: 'Siddipet',
    rank: 9,
    uid: 'TSD0018',
  },
  {
    name: 'Jagtial',
    rank: 10,
    uid: 'TSD0002',
  },
  {
    name: 'Peddapalli',
    rank: 11,
    uid: 'TSD0015',
  },
  {
    name: 'Jogulamba Gadwal',
    rank: 12,
    uid: 'TSD0025',
  },
  {
    name: 'Jangoan',
    rank: 13,
    uid: 'TSD0003',
  },
  {
    name: 'Yadadri Bhuvanagiri',
    rank: 14,
    uid: 'TSD0023',
  },
  {
    name: 'Wanaparthy',
    rank: 15,
    uid: 'TSD0020',
  },
  {
    name: 'Warangal Rural',
    rank: 16,
    uid: 'TSD0021',
  },
  {
    name: 'Nalgonda',
    rank: 17,
    uid: 'TSD0012',
  },
  {
    name: 'Rangareddy',
    rank: 18,
    uid: 'TSD0026',
  },
  {
    name: 'Suryapet',
    rank: 19,
    uid: 'TSD0027',
  },
  {
    name: 'Sangareddy',
    rank: 20,
    uid: 'TSD0017',
  },
  {
    name: 'Mahabubnagar',
    rank: 21,
    uid: 'TSD0033',
  },
  {
    name: 'Nirmal',
    rank: 22,
    uid: 'TSD0013',
  },
  {
    name: 'Narayanpet',
    rank: 23,
    uid: 'TSD0024',
  },
  {
    name: 'Nagarkurnool',
    rank: 24,
    uid: 'TSD0011',
  },
  {
    name: 'Vikarabad',
    rank: 25,
    uid: 'TSD0019',
  },
  {
    name: 'Khammam',
    rank: 26,
    uid: 'TSD0007',
  },
  {
    name: 'Mahabubabad',
    rank: 27,
    uid: 'TSD0008',
  },
  {
    name: 'Mulugu',
    rank: 28,
    uid: 'TSD0004',
  },
  {
    name: 'Jayashankar Bhupalpally',
    rank: 29,
    uid: 'TSD0032',
  },
  {
    name: 'Bhadradri Kothagudem',
    rank: 30,
    uid: 'TSD0001',
  },
  {
    name: 'Adilabad',
    rank: 31,
    uid: 'TSD0029',
  },
  {
    name: 'Mancherial',
    rank: 32,
    uid: 'TSD0009',
  },
  {
    name: 'Kumurambheem Asifabad',
    rank: 33,
    uid: 'TSD0031',
  },
];
