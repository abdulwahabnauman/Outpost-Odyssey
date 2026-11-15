export type SpaceWeatherStatus = 'live' | 'cached' | 'fallback_archive';

export interface NasaSolarFlare {
  flrID: string;
  beginTime: string;
  peakTime: string;
  endTime?: string;
  classType: string; // e.g. "M1.2", "X2.5", "C4.0"
  sourceLocation: string;
  activeRegionNum?: number;
  link: string;
}

export interface NasaCoronalMassEjection {
  activityID: string;
  startTime: string;
  note: string;
  catalog: string;
  cmeAnalyses?: Array<{
    time21_5?: string;
    latitude?: number;
    longitude?: number;
    halfAngle?: number;
    speed?: number; // km/s
    type?: string;
    isMostAccurate?: boolean;
    note?: string;
  }>;
}

export interface NasaGeomagneticStorm {
  gstID: string;
  startTime: string;
  allKpIndex?: Array<{
    observedTime: string;
    kpIndex: number; // 0 - 9
    source: string;
  }>;
  link: string;
}

export interface SpaceWeatherBriefing {
  status: SpaceWeatherStatus;
  retrievedAt: string;
  attribution: {
    source: string;
    database: string;
    url: string;
    creditNotice: string;
  };
  flares: NasaSolarFlare[];
  cmeEvents: NasaCoronalMassEjection[];
  geomagneticStorms: NasaGeomagneticStorm[];
  calculatedHazardLevel: 'low' | 'moderate' | 'elevated' | 'severe';
  hazardMultiplier: number; // e.g. 1.0 (calm) up to 2.2 (strong solar storm)
  educationalSummary: string;
  scientificDisclaimer: string;
}

export interface OsdrResearchCard {
  id: string;
  title: string;
  category: 'radiation' | 'microgravity' | 'immune_system' | 'plant_biology' | 'bone_density';
  osdrDatasetId: string;
  investigationTitle: string;
  summary: string;
  findings: string;
  gameApplication: string;
  sourceUrl: string;
}

