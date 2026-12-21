import RiverineFloodIcon from '@/assets/image/risk-assessment/riverine-flood.svg';
import UrbanFloodIcon from '@/assets/image/risk-assessment/urban-flood.svg';
import LandslideIcon from '@/assets/image/risk-assessment/landslide.svg';
import ExtremeHeatIcon from '@/assets/image/risk-assessment/extreme-heat.svg';
import DroughtIcon from '@/assets/image/risk-assessment/drought.svg';
import WildfireIcon from '@/assets/image/risk-assessment/wildfire.svg';
import ExtremeRainfallIcon from '@/assets/image/risk-assessment/extreme-rainfall.svg';
import CycloneIcon from '@/assets/image/risk-assessment/cyclone.svg';
import EarthquakeIcon from '@/assets/image/risk-assessment/earthquake.svg';

export const riskFactors = {
  highRisk: {
    riverine_flood: {
      title: 'Riverine Flood',
      content: (
        <div className="flex flex-col gap-4 p-6 bg-muted/30 border border-border rounded-lg shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10">
              <img src={RiverineFloodIcon} />
            </div>
            <h2 className="text-xl font-semibold leading-tight tracking-tight text-foreground">
              Riverine Flood
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h3 className="text-base font-medium text-foreground mb-1">
                Overview
              </h3>
              <p>
                Riverine floods occur when rivers overflow due to excessive
                rainfall or snowmelt, leading to inundation of adjacent lands.
                These floods are common during the monsoon season in India.
              </p>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Key Impacts
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Damage to infrastructure and agriculture</li>
                <li>Displacement of communities</li>
                <li>Economic losses and disruption of livelihoods</li>
              </ul>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Mitigation Strategies
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Construction of levees and floodways</li>
                <li>River basin management and afforestation</li>
                <li>Early warning systems and community awareness programs</li>
              </ul>
            </section>
          </div>
        </div>
      ),
      iconSrc: RiverineFloodIcon,
    },
    urban_flood: {
      title: 'Urban Flood',
      content: (
        <div className="flex flex-col gap-4 p-6 bg-muted/30 border border-border rounded-lg shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10">
              <img
                src={UrbanFloodIcon}
                alt="Urban Flood Icon"
                className="w-10 h-10"
              />
            </div>
            <h2 className="text-xl font-semibold leading-tight tracking-tight text-foreground">
              Urban Flood
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h3 className="text-base font-medium text-foreground mb-1">
                Overview
              </h3>
              <p>
                Urban floods result from inadequate drainage systems overwhelmed
                by heavy rainfall, often exacerbated by impervious surfaces and
                unplanned urbanization.
              </p>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Key Impacts
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Traffic disruptions and property damage</li>
                <li>Contamination of water supplies</li>
                <li>Public health risks due to waterborne diseases</li>
              </ul>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Mitigation Strategies
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Improved stormwater infrastructure</li>
                <li>Implementation of green spaces and permeable surfaces</li>
                <li>Urban planning and zoning regulations</li>
              </ul>
            </section>
          </div>
        </div>
      ),
      iconSrc: UrbanFloodIcon,
    },
    landslide: {
      title: 'Landslide',
      content: (
        <div className="flex flex-col gap-4 p-6 bg-muted/30 border border-border rounded-lg shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10">
              <img
                src={LandslideIcon}
                alt="Landslide Icon"
                className="w-10 h-10"
              />
            </div>
            <h2 className="text-xl font-semibold leading-tight tracking-tight text-foreground">
              Landslide
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h3 className="text-base font-medium text-foreground mb-1">
                Overview
              </h3>
              <p>
                Landslides involve the movement of rock, earth, or debris down a
                slope, often triggered by heavy rainfall, earthquakes, or human
                activities such as deforestation.
              </p>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Key Impacts
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Destruction of property and infrastructure</li>
                <li>Loss of life and injuries</li>
                <li>Disruption of transportation and communication networks</li>
              </ul>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Mitigation Strategies
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Afforestation and slope stabilization</li>
                <li>Land-use planning and hazard zoning</li>
                <li>Early warning systems and community preparedness</li>
              </ul>
            </section>
          </div>
        </div>
      ),
      iconSrc: LandslideIcon,
    },
    extreme_heat: {
      title: 'Extreme Heat',
      content: (
        <div className="flex flex-col gap-4 p-6 bg-muted/30 border border-border rounded-lg shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10">
              <img
                src={ExtremeHeatIcon}
                alt="Extreme Heat Icon"
                className="w-10 h-10"
              />
            </div>
            <h2 className="text-xl font-semibold leading-tight tracking-tight text-foreground">
              Extreme Heat
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h3 className="text-base font-medium text-foreground mb-1">
                Overview
              </h3>
              <p>
                Extreme heat refers to prolonged periods of high temperatures,
                often accompanied by high humidity, posing health risks and
                affecting infrastructure and agriculture.
              </p>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Key Impacts
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Heat-related illnesses and fatalities</li>
                <li>Increased energy demand and power outages</li>
                <li>Stress on water resources and reduced crop yields</li>
              </ul>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Mitigation Strategies
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Implementation of Heat Action Plans</li>
                <li>Urban greening and establishment of cooling centers</li>
                <li>Public awareness campaigns and early warning systems</li>
              </ul>
            </section>
          </div>
        </div>
      ),
      iconSrc: ExtremeHeatIcon,
    },
    drought: {
      title: 'Drought',
      content: (
        <div className="flex flex-col gap-4 p-6 bg-muted/30 border border-border rounded-lg shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10">
              <img src={DroughtIcon} alt="Drought Icon" className="w-10 h-10" />
            </div>
            <h2 className="text-xl font-semibold leading-tight tracking-tight text-foreground">
              Drought
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h3 className="text-base font-medium text-foreground mb-1">
                Overview
              </h3>
              <p>
                Droughts are prolonged periods of deficient rainfall leading to
                water shortages, affecting agriculture, ecosystems, and
                economies.
              </p>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Key Impacts
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Crop failures and food insecurity</li>
                <li>Water supply shortages</li>
                <li>Economic losses in agriculture-dependent sectors</li>
              </ul>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Mitigation Strategies
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Water conservation and management practices</li>
                <li>Development of drought-resistant crops</li>
                <li>Early warning and monitoring systems</li>
              </ul>
            </section>
          </div>
        </div>
      ),
      iconSrc: DroughtIcon,
    },
  },
  lowRisk: {
    wildfire: {
      title: 'Wildfire',
      content: (
        <div className="flex flex-col gap-4 p-6 bg-muted/30 border border-border rounded-lg shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10">
              <img
                src={WildfireIcon}
                alt="Wildfire Icon"
                className="w-10 h-10"
              />
            </div>
            <h2 className="text-xl font-semibold leading-tight tracking-tight text-foreground">
              Wildfire
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h3 className="text-base font-medium text-foreground mb-1">
                Overview
              </h3>
              <p>
                Wildfires, also known as forest fires, are uncontrolled fires
                occurring in natural vegetation, often sparked by lightning,
                human negligence, or intentional burning. India's wildfire-prone
                regions include Uttarakhand, Himachal Pradesh, Odisha, and parts
                of the Western Ghats.
              </p>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Key Impacts
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Destruction of forest cover and biodiversity</li>
                <li>Health issues due to smoke and poor air quality</li>
                <li>Soil degradation and increased carbon emissions</li>
              </ul>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Mitigation Strategies
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Fire line creation and controlled burning</li>
                <li>Community-based forest management</li>
                <li>
                  Early detection using satellite monitoring (e.g., Forest
                  Survey of India)
                </li>
              </ul>
            </section>
          </div>
        </div>
      ),
      iconSrc: WildfireIcon,
    },
    extreme_rainfall: {
      title: 'Extreme Rainfall',
      content: (
        <div className="flex flex-col gap-4 p-6 bg-muted/30 border border-border rounded-lg shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10">
              <img
                src={ExtremeRainfallIcon}
                alt="Extreme Rainfall Icon"
                className="w-10 h-10"
              />
            </div>
            <h2 className="text-xl font-semibold leading-tight tracking-tight text-foreground">
              Extreme Rainfall
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h3 className="text-base font-medium text-foreground mb-1">
                Overview
              </h3>
              <p>
                Extreme rainfall events are characterized by very high rainfall
                intensity in a short duration, often due to monsoonal surges or
                cyclonic activity. These events are increasing in frequency due
                to climate change.
              </p>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Key Impacts
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Urban and flash flooding</li>
                <li>Infrastructure strain and road damage</li>
                <li>Crop damage and soil erosion</li>
              </ul>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Mitigation Strategies
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Improved stormwater drainage systems</li>
                <li>Rainwater harvesting and permeable pavements</li>
                <li>Weather forecasting and public alerts via IMD</li>
              </ul>
            </section>
          </div>
        </div>
      ),
      iconSrc: ExtremeRainfallIcon,
    },
    cyclone: {
      title: 'Cyclone',
      content: (
        <div className="flex flex-col gap-4 p-6 bg-muted/30 border border-border rounded-lg shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10">
              <img src={CycloneIcon} alt="Cyclone Icon" className="w-10 h-10" />
            </div>
            <h2 className="text-xl font-semibold leading-tight tracking-tight text-foreground">
              Cyclone
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h3 className="text-base font-medium text-foreground mb-1">
                Overview
              </h3>
              <p>
                Cyclones are intense circular storms originating over warm ocean
                waters, affecting eastern (Bay of Bengal) and western (Arabian
                Sea) coastal states of India. IMD monitors and issues warnings
                during cyclone seasons (April-June, October-December).
              </p>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Key Impacts
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Storm surges and coastal flooding</li>
                <li>High wind damage to buildings and power lines</li>
                <li>Disruption of livelihoods and transport</li>
              </ul>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Mitigation Strategies
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Coastal embankments and cyclone shelters</li>
                <li>Disaster readiness drills and evacuation plans</li>
                <li>IMD cyclone tracking and real-time warning systems</li>
              </ul>
            </section>
          </div>
        </div>
      ),
      iconSrc: CycloneIcon,
    },
    earthquake: {
      title: 'Earthquake',
      content: (
        <div className="flex flex-col gap-4 p-6 bg-muted/30 border border-border rounded-lg shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10">
              <img
                src={EarthquakeIcon}
                alt="Earthquake Icon"
                className="w-10 h-10"
              />
            </div>
            <h2 className="text-xl font-semibold leading-tight tracking-tight text-foreground">
              Earthquake
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h3 className="text-base font-medium text-foreground mb-1">
                Overview
              </h3>
              <p>
                Earthquakes are sudden tremors caused by tectonic movements.
                India lies in a seismically active zone with high-risk areas in
                the Himalayan belt, Northeast, Gujarat, and parts of
                Maharashtra.
              </p>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Key Impacts
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Collapse of buildings and infrastructure</li>
                <li>Casualties and trauma</li>
                <li>Triggered landslides and tsunamis (in coastal quakes)</li>
              </ul>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Mitigation
              </h4>
              <p>
                Implementation of earthquake-resistant building codes, public
                awareness, early warning systems, and emergency response
                preparedness.
              </p>
            </section>
          </div>
        </div>
      ),
      iconSrc: EarthquakeIcon,
    },
  },

  mediumRisk: {
    drought: {
      title: 'Drought',
      content: (
        <div className="flex flex-col gap-4 p-6 bg-muted/30 border border-border rounded-lg shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10">
              <img src={DroughtIcon} alt="Drought Icon" className="w-10 h-10" />
            </div>
            <h2 className="text-xl font-semibold leading-tight tracking-tight text-foreground">
              Drought
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h3 className="text-base font-medium text-foreground mb-1">
                Overview
              </h3>
              <p>
                Drought is a prolonged period of water shortage resulting from
                below-average rainfall. It severely impacts agriculture, water
                supply, and rural livelihoods across arid and semi-arid regions
                like Rajasthan, Maharashtra, and Karnataka.
              </p>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Key Impacts
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Reduced crop yields and food insecurity</li>
                <li>Groundwater depletion and water scarcity</li>
                <li>Economic loss in agriculture and livestock sectors</li>
              </ul>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Mitigation Strategies
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Rainwater harvesting and watershed management</li>
                <li>
                  Drought-resistant crop varieties and efficient irrigation
                </li>
                <li>Early drought monitoring via IMD and ICAR systems</li>
              </ul>
            </section>
          </div>
        </div>
      ),
      iconSrc: DroughtIcon,
    },
    riverine_flood: {
      title: 'Riverine Flood',
      content: (
        <div className="flex flex-col gap-4 p-6 bg-muted/30 border border-border rounded-lg shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10">
              <img
                src={RiverineFloodIcon}
                alt="Riverine Flood Icon"
                className="w-10 h-10"
              />
            </div>
            <h2 className="text-xl font-semibold leading-tight tracking-tight text-foreground">
              Riverine Flood
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h3 className="text-base font-medium text-foreground mb-1">
                Overview
              </h3>
              <p>
                Riverine floods occur when rivers overflow due to excessive
                rainfall or glacial melt. India’s major flood-prone regions
                include Bihar, Assam, and Uttar Pradesh.
              </p>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Key Impacts
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Loss of life, homes, and agricultural land</li>
                <li>Damage to bridges, roads, and infrastructure</li>
                <li>Spread of waterborne diseases</li>
              </ul>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Mitigation Strategies
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Floodplain zoning and river embankments</li>
                <li>Reservoir management and flood forecasting</li>
                <li>Real-time flood alerts via CWC and IMD</li>
              </ul>
            </section>
          </div>
        </div>
      ),
      iconSrc: RiverineFloodIcon,
    },
    landslide: {
      title: 'Landslide',
      content: (
        <div className="flex flex-col gap-4 p-6 bg-muted/30 border border-border rounded-lg shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10">
              <img
                src={LandslideIcon}
                alt="Landslide Icon"
                className="w-10 h-10"
              />
            </div>
            <h2 className="text-xl font-semibold leading-tight tracking-tight text-foreground">
              Landslide
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h3 className="text-base font-medium text-foreground mb-1">
                Overview
              </h3>
              <p>
                Landslides involve the downward movement of rock and soil on
                slopes due to rainfall, earthquakes, or deforestation. They are
                common in the Himalayan and Western Ghats regions.
              </p>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Key Impacts
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Disruption of roads and communication lines</li>
                <li>Loss of life and property in hilly areas</li>
                <li>Soil erosion and environmental degradation</li>
              </ul>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Mitigation Strategies
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Soil stabilization and slope drainage management</li>
                <li>Vegetation cover restoration and reforestation</li>
                <li>GIS-based landslide hazard mapping</li>
              </ul>
            </section>
          </div>
        </div>
      ),
      iconSrc: LandslideIcon,
    },
    urban_flood: {
      title: 'Urban Flood',
      content: (
        <div className="flex flex-col gap-4 p-6 bg-muted/30 border border-border rounded-lg shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10">
              <img
                src={UrbanFloodIcon}
                alt="Urban Flood Icon"
                className="w-10 h-10"
              />
            </div>
            <h2 className="text-xl font-semibold leading-tight tracking-tight text-foreground">
              Urban Flood
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h3 className="text-base font-medium text-foreground mb-1">
                Overview
              </h3>
              <p>
                Urban floods are caused by intense rainfall overwhelming city
                drainage systems, often worsened by unplanned construction and
                poor stormwater management.
              </p>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Key Impacts
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Traffic congestion and property damage</li>
                <li>Power outages and transportation disruption</li>
                <li>Water contamination and health risks</li>
              </ul>
            </section>

            <section>
              <h4 className="text-sm font-semibold text-foreground mb-1">
                Mitigation Strategies
              </h4>
              <ul className="list-disc list-inside space-y-1">
                <li>Integrated urban drainage and rainwater harvesting</li>
                <li>Restoration of natural water channels</li>
                <li>Smart flood alert systems in metros</li>
              </ul>
            </section>
          </div>
        </div>
      ),
      iconSrc: UrbanFloodIcon,
    },
  },
};
