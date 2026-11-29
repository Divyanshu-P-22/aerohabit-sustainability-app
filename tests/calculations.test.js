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

describe('AeroHabit Calculation Engine Unit Tests', () => {
  describe('calculateTransportEmissions', () => {
    it('calculates petrol car emissions correctly', () => {
      // 10 km * 0.192 kg CO2/km = 1.92 kg CO2
      const result = calculateTransportEmissions('car_petrol', 10);
      expect(result).toBeCloseTo(1.92, 2);
    });

    it('calculates metro rail emissions correctly', () => {
      // 20 km * 0.015 kg CO2/km = 0.3 kg CO2
      const result = calculateTransportEmissions('metro', 20);
      expect(result).toBeCloseTo(0.3, 2);
    });

    it('returns 0 for walking or cycling', () => {
      expect(calculateTransportEmissions('walk', 15)).toBe(0);
      expect(calculateTransportEmissions('cycle', 15)).toBe(0);
    });

    it('handles 0 distance or invalid modes gracefully without NaN', () => {
      expect(calculateTransportEmissions('car_petrol', 0)).toBe(0);
      expect(calculateTransportEmissions('unknown_mode', 10)).toBe(0);
      expect(calculateTransportEmissions('car_petrol', -5)).toBe(0);
    });
  });

  describe('calculateDietEmissions', () => {
    it('returns correct emission factor for vegetarian diet', () => {
      expect(calculateDietEmissions('vegetarian')).toBe(3.81);
    });

    it('returns correct emission factor for vegan diet', () => {
      expect(calculateDietEmissions('vegan')).toBe(2.89);
    });

    it('returns correct emission factor for heavy non-veg diet', () => {
      expect(calculateDietEmissions('heavy_non_veg')).toBe(7.19);
    });

    it('defaults gracefully for invalid diet key', () => {
      expect(calculateDietEmissions('unknown')).toBe(3.81);
    });
  });

  describe('calculateEnergyEmissions', () => {
    it('computes kWh and applies grid carbon intensity correctly', () => {
      // Fan: 75W for 10 hours = 750 Wh = 0.75 kWh
      // Mixed grid factor = 0.70 kg CO2/kWh
      // Expected = 0.75 * 0.70 = 0.525 kg CO2
      const usage = { fan: 10 };
      const result = calculateEnergyEmissions(usage, 'mixed_grid');
      expect(result).toBeCloseTo(0.525, 2);
    });

    it('returns lower emissions for solar home setup', () => {
      const usage = { ac_1ton: 8 };
      const coalGridResult = calculateEnergyEmissions(usage, 'coal_grid');
      const solarResult = calculateEnergyEmissions(usage, 'solar_home');
      expect(solarResult).toBeLessThan(coalGridResult);
    });

    it('handles empty or zero usage safely', () => {
      expect(calculateEnergyEmissions({}, 'mixed_grid')).toBe(0);
    });
  });

  describe('calculateTotalFootprint', () => {
    it('sums transport, diet, energy, and cooking accurately', () => {
      const profile = {
        transportMode: 'metro',
        dailyKm: 20,
        dietType: 'vegetarian',
        gridType: 'mixed_grid',
        cookingFuel: 'lpg',
        applianceUsage: { fan: 8, led_light: 4 },
      };

      const fp = calculateTotalFootprint(profile);
      expect(fp.total).toBeGreaterThan(0);
      expect(fp.transport).toBeCloseTo(0.3, 1);
      expect(fp.diet).toBe(3.81);
      expect(fp.yearly).toBe(Math.round(fp.total * 365));
      expect(typeof fp.vsAverage).toBe('number');
    });
  });

  describe('calculateIndoorAQI', () => {
    it('computes realistic indoor AQI with positive and mitigating factors', () => {
      const outdoorAQI = 150;
      const indoorFactors = {
        cookingMethod: 'lpg_with_chimney', // +15
        ventilation: 'moderate', // x1.0
        indoorPlants: 'moderate', // -12
        cleaningProducts: 'natural', // +2
        smoking: 'none', // +0
        incense: 'none', // +0
      };

      const result = calculateIndoorAQI(outdoorAQI, indoorFactors);
      expect(result).toBeGreaterThan(0);
      expect(result).toBeLessThanOrEqual(500);
    });

    it('penalizes indoor smoking and unventilated cooking heavily', () => {
      const cleanSetup = calculateIndoorAQI(100, {
        cookingMethod: 'induction',
        ventilation: 'good',
        indoorPlants: 'many',
        cleaningProducts: 'natural',
        smoking: 'none',
        incense: 'none',
      });

      const pollutedSetup = calculateIndoorAQI(100, {
        cookingMethod: 'lpg_no_chimney',
        ventilation: 'poor',
        indoorPlants: 'none',
        cleaningProducts: 'chemical',
        smoking: 'indoor',
        incense: 'daily',
      });

      expect(pollutedSetup).toBeGreaterThan(cleanSetup);
    });
  });

  describe('getAQICategory', () => {
    it('categorizes AQI correctly across all breakpoints', () => {
      expect(getAQICategory(30).label).toBe('Good');
      expect(getAQICategory(75).label).toBe('Moderate');
      expect(getAQICategory(125).label).toBe('Unhealthy for Sensitive');
      expect(getAQICategory(180).label).toBe('Unhealthy');
      expect(getAQICategory(250).label).toBe('Very Unhealthy');
      expect(getAQICategory(350).label).toBe('Hazardous');
    });
  });

  describe('calculateSustainabilityScore & Grades', () => {
    it('assigns high score and A grade for low footprint and clean air', () => {
      const score = calculateSustainabilityScore({ total: 3.0 }, 40);
      expect(score).toBeGreaterThanOrEqual(80);
      const grade = getSustainabilityGrade(score);
      expect(['A+', 'A']).toContain(grade.grade);
    });

    it('assigns lower grade for high footprint and hazardous air', () => {
      const score = calculateSustainabilityScore({ total: 18.0 }, 250);
      expect(score).toBeLessThan(50);
    });
  });

  describe('generateDailyRoutine', () => {
    it('produces structured morning, afternoon, and evening routines', () => {
      const profile = {
        transportMode: 'car_petrol',
        dailyKm: 15,
        applianceUsage: { ac_1_5ton: 6 },
      };
      const routine = generateDailyRoutine(profile, 'winter');
      expect(routine.length).toBeGreaterThanOrEqual(8);
      expect(routine.some(r => r.category === 'air_quality')).toBe(true);
      expect(routine.some(r => r.category === 'transport')).toBe(true);
    });
  });

  describe('generateRecommendations', () => {
    it('generates specific actionable recommendations', () => {
      const profile = {
        transportMode: 'car_petrol',
        dailyKm: 25,
        dietType: 'heavy_non_veg',
        gridType: 'coal_grid',
        applianceUsage: { ac_1_5ton: 8 },
        indoorFactors: { cookingMethod: 'lpg_no_chimney', ventilation: 'poor', incense: 'daily', indoorPlants: 'none' },
      };
      const footprint = calculateTotalFootprint(profile);
      const recs = generateRecommendations(profile, footprint, 160);

      expect(recs.length).toBeGreaterThanOrEqual(4);
      expect(recs.some(r => r.category === 'transport')).toBe(true);
      expect(recs.some(r => r.category === 'diet')).toBe(true);
      expect(recs.some(r => r.category === 'energy')).toBe(true);
      expect(recs.some(r => r.category === 'air_quality')).toBe(true);
    });
  });
});
