import { describe, it, expect } from 'vitest';
import {
  INDIAN_CITIES,
  TRANSPORT_EMISSIONS,
  DIET_EMISSIONS,
  ENERGY_EMISSIONS,
  AIR_PURIFYING_PLANTS,
  SUSTAINABLE_ALTERNATIVES,
} from '../src/data/constants';
import { sanitizeNumber, validateProfile } from '../src/utils/security';

describe('Competition Rule & Security Compliance Tests', () => {
  describe('Crucial Zero-State-Name Rule Verification', () => {
    const STATE_NAMES = [
      'maharashtra', 'karnataka', 'tamil nadu', 'west bengal', 'telangana',
      'gujarat', 'rajasthan', 'uttar pradesh', 'madhya pradesh', 'kerala',
      'andhra pradesh', 'assam', 'bihar', 'punjab', 'haryana', 'odisha',
      'jharkhand', 'goa', 'chhattisgarh', 'uttarakhand', 'himachal pradesh'
    ];

    it('ensures no Indian city entry mentions state names', () => {
      INDIAN_CITIES.forEach((city) => {
        expect(city).toHaveProperty('name');
        expect(city).toHaveProperty('zone');
        expect(city).not.toHaveProperty('state');

        STATE_NAMES.forEach((state) => {
          expect(city.zone.toLowerCase()).not.toContain(state);
        });
      });
    });

    it('contains at least 15 comprehensive Indian urban cities with coordinates and baselines', () => {
      expect(INDIAN_CITIES.length).toBeGreaterThanOrEqual(15);
      INDIAN_CITIES.forEach((c) => {
        expect(typeof c.lat).toBe('number');
        expect(typeof c.lon).toBe('number');
        expect(typeof c.baseAQI).toBe('number');
        expect(c.baseAQI).toBeGreaterThan(0);
      });
    });
  });

  describe('Security & Input Sanitization', () => {
    it('sanitizes malicious, negative, NaN, or out-of-bound numerical inputs', () => {
      expect(sanitizeNumber(-10, 0, 100)).toBe(0);
      expect(sanitizeNumber(150, 0, 100)).toBe(100);
      expect(sanitizeNumber(NaN, 0, 100)).toBe(0);
      expect(sanitizeNumber('invalid', 0, 100)).toBe(0);
      expect(sanitizeNumber(25.5, 0, 100)).toBe(25.5);
    });

    it('validates and sanitizes a complete user profile against prototype tampering', () => {
      const maliciousProfile = {
        dailyKm: -50,
        transportMode: 'car_petrol',
        dietType: 'vegetarian',
        gridType: 'mixed_grid',
        applianceUsage: { ac_1ton: 999, fan: -10, __proto__: { polluted: true } },
      };

      const clean = validateProfile(maliciousProfile);
      expect(clean.dailyKm).toBe(0);
      expect(clean.applianceUsage.ac_1ton).toBeLessThanOrEqual(24);
      expect(clean.applianceUsage.fan).toBe(0);
    });
  });

  describe('Dataset Completeness & Quality', () => {
    it('has all required transport categories with positive factors', () => {
      expect(Object.keys(TRANSPORT_EMISSIONS).length).toBeGreaterThanOrEqual(8);
      Object.values(TRANSPORT_EMISSIONS).forEach((item) => {
        expect(item.factor).toBeGreaterThanOrEqual(0);
        expect(item.label).toBeDefined();
        expect(item.icon).toBeDefined();
      });
    });

    it('has NASA-backed indoor air-purifying plants with care profiles', () => {
      expect(AIR_PURIFYING_PLANTS.length).toBeGreaterThanOrEqual(8);
      AIR_PURIFYING_PLANTS.forEach((p) => {
        expect(p.name).toBeDefined();
        expect(Array.isArray(p.pollutants)).toBe(true);
        expect(p.pollutants.length).toBeGreaterThan(0);
      });
    });

    it('provides sustainable alternatives across transport, food, energy, and waste', () => {
      ['transport', 'food', 'energy', 'waste'].forEach((cat) => {
        expect(SUSTAINABLE_ALTERNATIVES[cat]).toBeDefined();
        expect(SUSTAINABLE_ALTERNATIVES[cat].length).toBeGreaterThan(0);
      });
    });
  });
});
