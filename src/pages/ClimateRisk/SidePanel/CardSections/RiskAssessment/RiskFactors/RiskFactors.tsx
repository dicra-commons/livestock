/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
} from '@/components/ui';
import { riskFactors } from './RiskFactorData';

const RiskFactors = ({ apiData }: { apiData: any }) => {
  const data = Array.isArray(apiData) && apiData.length > 0 ? apiData[0] : {};

  // API to Internal keys mapping
  const keyMap: Record<string, string> = {
    current_flood_risk: 'riverine_flood',
    current_urban_flood_risk: 'urban_flood',
    current_landslide_risk: 'landslide',
    current_heatstress_risk: 'extreme_heat',
    current_drought_risk: 'drought',
    current_fire_risk: 'wildfire',
    current_extreme_precipitation_risk: 'extreme_rainfall',
    current_cyclone_risk: 'cyclone',
    current_earthquake_risk: 'earthquake',
  };

  // Categorization
  const categorized: any = {
    highRisk: [],
    mediumRisk: [],
    lowRisk: [],
  };

  Object.entries(data || {}).forEach(([key, value]: any) => {
    if (!value || value === 'null') return;

    const normalized = String(value).toLowerCase();
    const mappedKey = keyMap[key];
    if (!mappedKey) return;

    if (['very high', 'high'].includes(normalized)) {
      categorized.highRisk.push(mappedKey);
    } else if (['medium', 'moderate'].includes(normalized)) {
      categorized.mediumRisk.push(mappedKey);
    } else if (['low', 'very low'].includes(normalized)) {
      categorized.lowRisk.push(mappedKey);
    }
  });

  // Render accordion items
  const renderAccordionItems = (
    riskLevel: 'highRisk' | 'mediumRisk' | 'lowRisk',
    label: string,
    badgeVariant: 'high' | 'medium' | 'low'
  ) =>
    categorized[riskLevel]?.map((key: string) => {
      const factor =
        (riskFactors as any)?.highRisk?.[key] ||
        (riskFactors as any)?.mediumRisk?.[key] ||
        (riskFactors as any)?.lowRisk?.[key];
      if (!factor) return null;

      return (
        <AccordionItem key={key} value={`${riskLevel}-${key}`}>
          <AccordionTrigger className="flex items-center justify-between gap-2 text-left no-underline hover:no-underline">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8">
                  <img
                    src={factor.iconSrc}
                    alt={`${factor.title} icon`}
                    className="w-8 h-8"
                  />
                </div>
                <h2 className="text-gray-700 text-lg font-bold">
                  {factor.title}
                </h2>
              </div>
              <Badge variant={badgeVariant as any} className="text-xs">
                {label}
              </Badge>
            </div>
          </AccordionTrigger>
          <AccordionContent>{factor.content}</AccordionContent>
        </AccordionItem>
      );
    });

  return (
    <div className="flex flex-col gap-6">
      {/* Accordion Section (unchanged) */}
      <Accordion type="multiple" className="w-full">
        {renderAccordionItems('highRisk', 'High', 'high')}
        {renderAccordionItems('mediumRisk', 'Medium', 'medium')}
        {renderAccordionItems('lowRisk', 'Low', 'low')}
      </Accordion>
    </div>
  );
};

export default RiskFactors;
