import { describe, it, expect } from 'vitest';
import {
  calculateTransportEmissions,
  calculateDietEmissions,
  calculateEnergyEmissions,
  calculateTotalFootprint,
  calculateIndoorAQI,
  getAQICategory,
  getSeasonalAQI,
  generateRecommendations,
  calculateSustainabilityScore,
  getSustainabilityGrade,
  generateDailyRoutine,
} from '../src/utils/calculations';
import { sanitizeNumber, validateProfile } from '../src/utils/security';
import { APPLIANCES, getSeasonLabel } from '../src/data/constants';

describe('Comprehensive Edge Cases & Boundary Conditions', () => {
  describe('Extreme Numerical Boundaries for Calculations', () => {
    it('handles negative, non-numeric, or null dailyKm gracefully', () => {
      expect(calculateTransportEmissions('car_petrol', -100)).toBe(0);
      expect(calculateTransportEmissions('car_petrol', null)).toBe(0);
      expect(calculateTransportEmissions('car_petrol', undefined)).toBe(0);
      expect(calculateTransportEmissions('car_petrol', NaN)).toBe(0);
      expect(calculateTransportEmissions('car_petrol', 'text')).toBe(0);
    });

    it('handles negative appliance usage and boundary hours (> 24 hrs)', () => {
      const usageNegative = { fan: -10, ac_1ton: 'invalid' };
      expect(calculateEnergyEmissions(usageNegative, 'mixed_grid')).toBe(0);

      const usageOverflow = { fan: 30 };
      const emissionsOverflow = calculateEnergyEmissions(usageOverflow, 'mixed_grid');
      expect(emissionsOverflow).toBeGreaterThan(0);
    });

    it('handles AQI extremes correctly (0, 25, 100, 150, 250, 450, 999)', () => {
      expect(getAQICategory(0).label).toBe('Good');
      expect(getAQICategory(25).label).toBe('Good');
      expect(getAQICategory(75).label).toBe('Moderate');
      expect(getAQICategory(150).label).toBe('Unhealthy for Sensitive');
      expect(getAQICategory(250).label).toBe('Very Unhealthy');
      expect(getAQICategory(450).label).toBe('Hazardous');
      expect(getAQICategory(999).label).toBe('Hazardous');
      expect(getAQICategory(-50).label).toBe('Good');
    });

    it('computes seasonal AQI correctly based on seasonal multipliers', () => {
      const baseAQI = 150;
      const seasonal = getSeasonalAQI(baseAQI);
      expect(typeof seasonal).toBe('number');
      expect(seasonal).toBeGreaterThan(0);
      expect(getSeasonalAQI(0)).toBe(0);
    });
  });

  describe('Empty, Partial, and Malformed Profile Handling', () => {
    it('evaluates minimal fallback profile safely without crashing', () => {
      const minimalProfile = {
        city: null,
        dailyKm: 0,
        transportMode: 'walk',
        dietType: 'vegan',
        gridType: 'solar_home',
        cookingFuel: 'induction',
        applianceUsage: {},
        indoorFactors: {
          cookingMethod: 'induction',
          ventilation: 'good',
          indoorPlants: 'many',
          cleaningProducts: 'natural',
          smoking: 'none',
          incense: 'none',
        },
      };

      const footprint = calculateTotalFootprint(minimalProfile);
      expect(footprint.total).toBeGreaterThanOrEqual(0);
      expect(footprint.transport).toBe(0);

      const indoorAQI = calculateIndoorAQI(100, minimalProfile.indoorFactors);
      expect(indoorAQI).toBeLessThan(100);

      const score = calculateSustainabilityScore(footprint, indoorAQI);
      expect(score).toBeGreaterThan(60);

      const recommendations = generateRecommendations(minimalProfile, footprint);
      expect(Array.isArray(recommendations)).toBe(true);

      const routine = generateDailyRoutine(minimalProfile, 'summer');
      expect(routine.length).toBeGreaterThan(0);
    });

    it('protects against missing indoor factors with standard defaults', () => {
      const aqiWithDefaults = calculateIndoorAQI(150, {});
      expect(typeof aqiWithDefaults).toBe('number');
      expect(aqiWithDefaults).toBeGreaterThan(0);
    });
  });

  describe('Sanitization & Invariant Safety', () => {
    it('properly bounds numbers between min and max', () => {
      expect(sanitizeNumber(50, 0, 100, 10)).toBe(50);
      expect(sanitizeNumber(-5, 0, 100, 10)).toBe(0);
      expect(sanitizeNumber(150, 0, 100, 10)).toBe(100);
      expect(sanitizeNumber('abc', 0, 100, 10)).toBe(10);
    });

    it('formats season labels cleanly', () => {
      expect(getSeasonLabel('winter')).toContain('Winter');
      expect(getSeasonLabel('summer')).toContain('Summer');
      expect(getSeasonLabel('monsoon')).toContain('Monsoon');
      expect(getSeasonLabel('invalid')).toBe('invalid');
    });

    it('verifies all appliance wattages are positive non-zero numbers', () => {
      Object.values(APPLIANCES).forEach((app) => {
        expect(app.watts).toBeGreaterThan(0);
        expect(app.label).toBeTruthy();
      });
    });
  });
});
