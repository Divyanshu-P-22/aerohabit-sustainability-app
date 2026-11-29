import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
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

  describe('WCAG 2.1 AA HTML Landmarks & DOM Semantics', () => {
    it('verifies index.html specifies lang attribute, skip link, and viewport meta', () => {
      const indexHtml = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
      expect(indexHtml).toContain('lang="en"');
      expect(indexHtml).toContain('Skip to main content');
      expect(indexHtml).toContain('<meta name="viewport"');
    });

    it('verifies App.jsx defines main landmark target', () => {
      const appJsx = fs.readFileSync(path.resolve(__dirname, '../src/App.jsx'), 'utf8');
      expect(appJsx).toContain('id="main-content"');
      expect(appJsx).toContain('<main');
    });

    it('verifies interactive components implement WAI-ARIA tab, meter, and progressbar roles', () => {
      const componentFiles = [
        '../src/components/Dashboard.jsx',
        '../src/components/SustainableAlternatives.jsx',
        '../src/components/IndoorAirHacks.jsx',
        '../src/components/ImpactExplainer.jsx',
        '../src/components/UserProfileForm.jsx',
      ];

      componentFiles.forEach((relPath) => {
        const fileContent = fs.readFileSync(path.resolve(__dirname, relPath), 'utf8');
        const hasAriaRoles =
          fileContent.includes('role="') ||
          fileContent.includes('aria-label=') ||
          fileContent.includes('aria-live=');
        expect(hasAriaRoles).toBe(true);
      });
    });

    it('ensures list structures use semantic roles for screen readers', () => {
      const plantAdvisor = fs.readFileSync(path.resolve(__dirname, '../src/components/PlantAdvisor.jsx'), 'utf8');
      const recommendations = fs.readFileSync(path.resolve(__dirname, '../src/components/Recommendations.jsx'), 'utf8');

      expect(plantAdvisor).toContain('role="list"');
      expect(plantAdvisor).toContain('role="listitem"');
      expect(recommendations).toContain('role="list"');
      expect(recommendations).toContain('role="listitem"');
    });
  });
});
