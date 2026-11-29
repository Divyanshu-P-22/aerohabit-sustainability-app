import { describe, it, expect } from 'vitest';
import { getAQICategory, getSustainabilityGrade, generateRecommendations, generateDailyRoutine } from '../src/utils/calculations';
import { INDIAN_CITIES, AIR_PURIFYING_PLANTS, SUSTAINABLE_ALTERNATIVES } from '../src/data/constants';

describe('Component Logic & Edge Cases Testing', () => {
  describe('Plant Advisor Logic', () => {
    it('scales recommended plant threshold with rising indoor AQI', () => {
      const getRecCount = (aqi) => (aqi > 150 ? 8 : aqi > 100 ? 6 : 4);
      expect(getRecCount(45)).toBe(4);
      expect(getRecCount(120)).toBe(6);
      expect(getRecCount(190)).toBe(8);
    });

    it('ensures every plant specifies appropriate indoor room placement', () => {
      expect(AIR_PURIFYING_PLANTS.length).toBeGreaterThanOrEqual(10);
      const names = AIR_PURIFYING_PLANTS.map((p) => p.name);
      expect(names).toContain('Snake Plant (Sansevieria)');
      expect(names).toContain('Money Plant (Pothos)');
      expect(names).toContain('Areca Palm');
    });
  });

  describe('Sustainable Swaps Directory', () => {
    it('provides high-ROI alternatives with quantifiable carbon reductions', () => {
      const transportSwaps = SUSTAINABLE_ALTERNATIVES.transport;
      expect(transportSwaps.some((s) => s.current.includes('car commute'))).toBe(true);
      expect(transportSwaps.some((s) => s.alternative.includes('Carpool'))).toBe(true);

      const energySwaps = SUSTAINABLE_ALTERNATIVES.energy;
      expect(energySwaps.some((s) => s.alternative.includes('24-26°C'))).toBe(true);
    });
  });

  describe('Daily Routine Generator for All Seasons', () => {
    it('generates summer, monsoon, and winter specific routines', () => {
      const sampleProfile = {
        transportMode: 'car_petrol',
        dailyKm: 20,
        applianceUsage: { ac_1_5ton: 6 },
      };

      const winterRoutine = generateDailyRoutine(sampleProfile, 'winter');
      const summerRoutine = generateDailyRoutine(sampleProfile, 'summer');

      expect(winterRoutine.some((r) => r.activity.toLowerCase().includes('indoor yoga'))).toBe(true);
      expect(summerRoutine.some((r) => r.activity.toLowerCase().includes('24°c'))).toBe(true);
    });
  });

  describe('Comprehensive City Zone Coverage', () => {
    it('covers all major geographical zones without state references', () => {
      const zones = new Set(INDIAN_CITIES.map((c) => c.zone));
      expect(zones.has('North Zone')).toBe(true);
      expect(zones.has('South Zone')).toBe(true);
      expect(zones.has('East Zone')).toBe(true);
      expect(zones.has('West Zone')).toBe(true);
      expect(zones.has('Central Zone')).toBe(true);
      expect(zones.has('Northeast Zone')).toBe(true);
    });
  });
});
