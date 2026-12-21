import { lazy } from 'react';

const DashboardPage = lazy(() => import('@/pages/HeatImpact/HeatImpact'));

const ClimateRiskPage = lazy(() => import('@/pages/ClimateRisk/ClimateRisk'));

const StatisticsPage = lazy(() => import('@/pages/Statistics/Statistics'));

export const publicRoutes = [
  { path: '/', element: DashboardPage },
  { path: '/climate', element: ClimateRiskPage },
  { path: '/statistics', element: StatisticsPage },
];
