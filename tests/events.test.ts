import { describe, it, expect } from 'vitest';
import { EVENT_TEMPLATES, generateDailyEvent } from '../src/data/events';
import { DAILY_DECISION_POOL, getDailyDecision } from '../src/data/decisions';

describe('Events and Daily Decision Systems', () => {
  it('does not generate random events on Day 1 (onboarding window)', () => {
    for (let i = 0; i < 20; i++) {
      const evt = generateDailyEvent(1, 'moon', []);
      expect(evt).toBeNull();
    }
  });

  it('respects destination constraints for Martian dust storms', () => {
    const dustStormTemplate = EVENT_TEMPLATES.find((t) => t.eventType === 'dust_storm');
    expect(dustStormTemplate).toBeDefined();
    expect(dustStormTemplate?.applicableDestinations).toContain('mars');
    expect(dustStormTemplate?.applicableDestinations).not.toContain('moon');
  });

  it('provides comprehensive operational decisions with educational notes', () => {
    expect(DAILY_DECISION_POOL.length).toBeGreaterThanOrEqual(4);

    for (let day = 1; day <= 10; day++) {
      const decision = getDailyDecision(day);
      expect(decision.id).toContain(`day_${day}`);
      expect(decision.options.length).toBeGreaterThanOrEqual(2);

      for (const option of decision.options) {
        expect(option.label).toBeTruthy();
        expect(option.consequence.educationalNote).toBeTruthy();
      }
    }
  });
});
