/**
 * Security & Input Sanitization Utilities
 * Protects against malformed data, prototype pollution, NaN injection, and out-of-bounds parameters.
 */

/**
 * Sanitizes any numerical input within strict safe bounds
 * @param {any} value - Input value to validate
 * @param {number} min - Lower bound (inclusive)
 * @param {number} max - Upper bound (inclusive)
 * @param {number} defaultValue - Fallback value if invalid
 * @returns {number} Cleaned, bounded numerical value
 */
export function sanitizeNumber(value, min = 0, max = Infinity, defaultValue = 0) {
  const parsed = Number(value);
  if (Number.isNaN(parsed) || !Number.isFinite(parsed)) {
    return defaultValue;
  }
  return Math.max(min, Math.min(max, parsed));
}

/**
 * Validates and sanitizes a complete User Profile object
 * @param {object} profile - Raw user profile object
 * @returns {object} Safe, cloned profile object with strictly bounded values
 */
export function validateProfile(profile) {
  if (!profile || typeof profile !== 'object') {
    return {};
  }

  const clean = {
    city: profile.city || null,
    transportMode: typeof profile.transportMode === 'string' ? profile.transportMode.slice(0, 30) : 'car_petrol',
    dailyKm: sanitizeNumber(profile.dailyKm, 0, 200, 15),
    dietType: typeof profile.dietType === 'string' ? profile.dietType.slice(0, 30) : 'moderate_non_veg',
    gridType: typeof profile.gridType === 'string' ? profile.gridType.slice(0, 30) : 'mixed_grid',
    cookingFuel: typeof profile.cookingFuel === 'string' ? profile.cookingFuel.slice(0, 20) : 'lpg',
    applianceUsage: {},
    indoorFactors: {},
  };

  // Sanitize appliances (0 to 24 hours per day max)
  if (profile.applianceUsage && typeof profile.applianceUsage === 'object') {
    for (const [key, val] of Object.entries(profile.applianceUsage)) {
      if (key !== '__proto__' && key !== 'constructor' && key !== 'prototype') {
        clean.applianceUsage[key] = sanitizeNumber(val, 0, 24, 0);
      }
    }
  }

  // Sanitize indoor air quality factors
  if (profile.indoorFactors && typeof profile.indoorFactors === 'object') {
    for (const [key, val] of Object.entries(profile.indoorFactors)) {
      if (key !== '__proto__' && key !== 'constructor' && key !== 'prototype') {
        clean.indoorFactors[key] = typeof val === 'string' ? val.slice(0, 40) : '';
      }
    }
  }

  return clean;
}
