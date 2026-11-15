import { SpaceWeatherBriefing } from '../types/nasa';

export const FALLBACK_SPACE_WEATHER: SpaceWeatherBriefing = {
  status: 'fallback_archive',
  retrievedAt: new Date().toISOString(),
  attribution: {
    source: 'NASA DONKI Space Weather Archive',
    database: 'NASA GSFC Heliophysics / CCMC',
    url: 'https://ccmc.gsfc.nasa.gov/tools/DONKI/',
    creditNotice: 'Verified historical space weather event record from NASA heliophysics monitoring.',
  },
  flares: [
    {
      flrID: '2024-05-10T17:44:00-FLR-001',
      beginTime: '2024-05-10T17:44Z',
      peakTime: '2024-05-10T17:58Z',
      endTime: '2024-05-10T18:12Z',
      classType: 'X5.8',
      sourceLocation: 'S18W89',
      activeRegionNum: 13664,
      link: 'https://kauai.ccmc.gsfc.nasa.gov/DONKI/view/FLR/2024-05-10T17:44:00-FLR-001/1',
    },
    {
      flrID: '2024-05-11T01:23:00-FLR-001',
      beginTime: '2024-05-11T01:15Z',
      peakTime: '2024-05-11T01:23Z',
      endTime: '2024-05-11T01:35Z',
      classType: 'M8.8',
      sourceLocation: 'S17W78',
      activeRegionNum: 13664,
      link: 'https://kauai.ccmc.gsfc.nasa.gov/DONKI/view/FLR/2024-05-11T01:23:00-FLR-001/1',
    },
  ],
  cmeEvents: [
    {
      activityID: '2024-05-10T18:00:00-CME-001',
      startTime: '2024-05-10T18:00Z',
      note: 'Fast halo coronal mass ejection associated with X5.8 solar flare from AR 13664.',
      catalog: 'DONKI',
      cmeAnalyses: [
        {
          speed: 1250,
          halfAngle: 65,
          type: 'C',
          note: 'Interplanetary shock propagation modeled toward inner planets.',
        },
      ],
    },
  ],
  geomagneticStorms: [
    {
      gstID: '2024-05-10T22:00:00-GST-001',
      startTime: '2024-05-10T22:00Z',
      allKpIndex: [
        { observedTime: '2024-05-10T21:00Z', kpIndex: 8, source: 'NOAA SWPC' },
        { observedTime: '2024-05-11T00:00Z', kpIndex: 9, source: 'NOAA SWPC' },
      ],
      link: 'https://kauai.ccmc.gsfc.nasa.gov/DONKI/view/GST/2024-05-10T22:00:00-GST-001/1',
    },
  ],
  calculatedHazardLevel: 'elevated',
  hazardMultiplier: 1.5,
  educationalSummary: 'Elevated space weather conditions. Solar proton fluxes are higher than quiet-sun baseline.',
  scientificDisclaimer: 'DONKI events represent solar observation data and are not direct measurements of radiation dose on the lunar or martian surface. This hazard index is an educational approximation of deep space weather risk.',
};

const LOCAL_STORAGE_WEATHER_KEY = 'outpost_odyssey_space_weather';

export async function fetchSpaceWeather(): Promise<SpaceWeatherBriefing> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);

    const response = await fetch('/api/space-weather', {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    clearTimeout(timer);

    if (!response.ok) {
      throw new Error(`Server returned HTTP ${response.status}`);
    }

    const data: SpaceWeatherBriefing = await response.json();
    if (data && data.calculatedHazardLevel) {
      try {
        localStorage.setItem(LOCAL_STORAGE_WEATHER_KEY, JSON.stringify(data));
      } catch {
        // Ignore localStorage quota errors
      }
      return data;
    }
    throw new Error('Malformed data from space weather endpoint');
  } catch (err) {
    console.info('Using cached or fallback space weather briefing:', err);

    // Try localStorage cache
    try {
      const cached = localStorage.getItem(LOCAL_STORAGE_WEATHER_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        parsed.status = 'cached';
        return parsed;
      }
    } catch {
      // Ignore
    }

    return FALLBACK_SPACE_WEATHER;
  }
}

