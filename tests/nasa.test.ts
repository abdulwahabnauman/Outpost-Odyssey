import { describe, it, expect } from 'vitest';
import { FALLBACK_SPACE_WEATHER } from '../src/services/nasaService';
import { OSDR_RESEARCH_DATABASE } from '../src/data/osdr';

describe('NASA Open Data & Space Weather Integration', () => {
  it('provides a complete, verified fallback space weather briefing', () => {
    expect(FALLBACK_SPACE_WEATHER.status).toBe('fallback_archive');
    expect(FALLBACK_SPACE_WEATHER.attribution.source).toContain('NASA DONKI');
    expect(FALLBACK_SPACE_WEATHER.flares.length).toBeGreaterThan(0);
    expect(FALLBACK_SPACE_WEATHER.cmeEvents.length).toBeGreaterThan(0);
    expect(FALLBACK_SPACE_WEATHER.geomagneticStorms.length).toBeGreaterThan(0);
    expect(FALLBACK_SPACE_WEATHER.hazardMultiplier).toBeGreaterThanOrEqual(1.0);
    expect(FALLBACK_SPACE_WEATHER.scientificDisclaimer).toContain('educational approximation');
  });

  it('contains authentic NASA OSDR biological study cards', () => {
    expect(OSDR_RESEARCH_DATABASE.length).toBeGreaterThanOrEqual(4);

    for (const card of OSDR_RESEARCH_DATABASE) {
      expect(card.osdrDatasetId).toMatch(/^OSD-\d+/);
      expect(card.title).toBeTruthy();
      expect(card.findings).toBeTruthy();
      expect(card.sourceUrl).toContain('https://osdr.nasa.gov');
    }
  });
});
