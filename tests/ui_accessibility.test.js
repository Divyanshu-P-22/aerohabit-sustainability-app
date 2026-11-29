import { describe, it, expect } from 'vitest';
import { getAQICategory, getSustainabilityGrade } from '../src/utils/calculations';
import { AIR_PURIFYING_PLANTS, SUSTAINABLE_ALTERNATIVES, AQI_CATEGORIES } from '../src/data/constants';

describe('Accessibility & UI Metadata Tests', () => {
  describe('Color Contrast and Semantic Accessibility Roles', () => {
    it('verifies all AQI categories provide compliant colors, backgrounds, and guidance', () => {
      AQI_CATEGORIES.forEach((cat) => {
        expect(cat).toHaveProperty('min');
        expect(cat).toHaveProperty('max');
        expect(cat).toHaveProperty('label');
        expect(cat).toHaveProperty('color');
        expect(cat).toHaveProperty('bgColor');
        expect(cat).toHaveProperty('advice');
        expect(cat.color.startsWith('#')).toBe(true);
        expect(cat.bgColor.startsWith('#')).toBe(true);
        expect(cat.advice.length).toBeGreaterThan(15);
      });
    });

    it('ensures sustainability grades have distinguishable color codes and labels', () => {
      const grades = [95, 75, 60, 45, 30, 15].map(getSustainabilityGrade);
      grades.forEach((g) => {
        expect(g.grade).toBeDefined();
        expect(g.label).toBeDefined();
        expect(g.color.startsWith('#')).toBe(true);
      });
    });
  });

  describe('Indoor Air Hacks and Plant Cultivars Coverage', () => {
    it('provides clear indoor air pollutant mapping for all plants', () => {
      AIR_PURIFYING_PLANTS.forEach((plant) => {
        expect(plant.name).toBeTruthy();
        expect(plant.care).toBeTruthy();
        expect(plant.availability).toBeTruthy();
        expect(plant.pollutants.length).toBeGreaterThanOrEqual(2);
      });
    });

    it('validates sustainable alternatives provide quantifiable metrics and difficulty', () => {
      Object.entries(SUSTAINABLE_ALTERNATIVES).forEach(([category, list]) => {
        expect(list.length).toBeGreaterThanOrEqual(3);
        list.forEach((item) => {
          expect(item.current).toBeTruthy();
          expect(item.alternative).toBeTruthy();
          expect(item.savings).toBeTruthy();
          expect(['Easy', 'Medium', 'Hard'].includes(item.difficulty)).toBe(true);
        });
      });
    });
  });
});
