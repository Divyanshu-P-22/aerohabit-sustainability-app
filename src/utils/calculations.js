import {
  TRANSPORT_EMISSIONS,
  DIET_EMISSIONS,
  ENERGY_EMISSIONS,
  APPLIANCES,
  INDOOR_AQ_FACTORS,
  AQI_CATEGORIES,
  SEASONAL_MULTIPLIER,
  getCurrentSeason,
} from '../data/constants';

/**
 * Calculate daily transport emissions (kg CO2)
 * @param {string} transportMode
 * @param {number} dailyKm
 * @returns {number}
 */
export function calculateTransportEmissions(transportMode, dailyKm) {
  const safeKm = Math.max(0, Number(dailyKm) || 0);
  const mode = TRANSPORT_EMISSIONS[transportMode];
  if (!mode) return 0;
  return mode.factor * safeKm;
}

/**
 * Calculate daily diet emissions (kg CO2)
 * @param {string} dietType
 * @returns {number}
 */
export function calculateDietEmissions(dietType) {
  const diet = DIET_EMISSIONS[dietType];
  if (!diet) return DIET_EMISSIONS.vegetarian.factor;
  return diet.factor;
}

/**
 * Calculate daily energy emissions from appliances (kg CO2)
 */
export function calculateEnergyEmissions(applianceUsage, gridType) {
  const grid = ENERGY_EMISSIONS[gridType];
  if (!grid) return 0;

  let totalKWh = 0;
  for (const [appliance, hours] of Object.entries(applianceUsage)) {
    const app = APPLIANCES[appliance];
    if (app && hours > 0) {
      totalKWh += (app.watts * hours) / 1000;
    }
  }

  return totalKWh * grid.factor;
}

/**
 * Calculate total daily carbon footprint
 */
export function calculateTotalFootprint(profile) {
  const transport = calculateTransportEmissions(profile.transportMode, profile.dailyKm);
  const diet = calculateDietEmissions(profile.dietType);
  const energy = calculateEnergyEmissions(profile.applianceUsage || {}, profile.gridType);

  // LPG cooking emissions (per day, assuming 1 cylinder per month)
  let cooking = 0;
  if (profile.cookingFuel === 'lpg') {
    cooking = ENERGY_EMISSIONS.lpg_cooking.factor / 30; // daily share of one cylinder
  }

  const total = transport + diet + energy + cooking;
  const roundedTotal = Math.round(total * 100) / 100;

  return {
    total: roundedTotal,
    transport: Math.round(transport * 100) / 100,
    diet: Math.round(diet * 100) / 100,
    energy: Math.round(energy * 100) / 100,
    cooking: Math.round(cooking * 100) / 100,
    yearly: Math.round(roundedTotal * 365),
    // Indian average per capita is ~1.9 tonnes/year = ~5.2 kg/day
    vsAverage: Math.round(((roundedTotal / 5.2) * 100) - 100),
  };
}

/**
 * Calculate estimated indoor AQI based on outdoor AQI and indoor factors
 */
export function calculateIndoorAQI(outdoorAQI, indoorFactors) {
  // Indoor/outdoor ratio typically 0.5-0.8 in Indian homes
  let baseIndoor = outdoorAQI * 0.65;

  // Add cooking impact
  const cooking = INDOOR_AQ_FACTORS.cooking_method[indoorFactors.cookingMethod];
  if (cooking) baseIndoor += cooking.impact;

  // Apply ventilation multiplier
  const ventilation = INDOOR_AQ_FACTORS.ventilation[indoorFactors.ventilation];
  if (ventilation) baseIndoor *= ventilation.multiplier;

  // Subtract plant reduction
  const plants = INDOOR_AQ_FACTORS.indoor_plants[indoorFactors.indoorPlants];
  if (plants) baseIndoor -= plants.reduction;

  // Add cleaning product impact
  const cleaning = INDOOR_AQ_FACTORS.cleaning_products[indoorFactors.cleaningProducts];
  if (cleaning) baseIndoor += cleaning.impact;

  // Add smoking impact
  const smoking = INDOOR_AQ_FACTORS.smoking[indoorFactors.smoking];
  if (smoking) baseIndoor += smoking.impact;

  // Add incense impact
  const incense = INDOOR_AQ_FACTORS.incense[indoorFactors.incense];
  if (incense) baseIndoor += incense.impact;

  return Math.max(0, Math.min(500, Math.round(baseIndoor)));
}

/**
 * Get AQI category info
 */
export function getAQICategory(aqi) {
  const safeAQI = Math.max(0, Number(aqi) || 0);
  for (const cat of AQI_CATEGORIES) {
    if (safeAQI >= cat.min && safeAQI <= cat.max) return cat;
  }
  return AQI_CATEGORIES[AQI_CATEGORIES.length - 1];
}

/**
 * Get seasonally-adjusted AQI for a city
 */
export function getSeasonalAQI(baseAQI) {
  const season = getCurrentSeason();
  const multiplier = SEASONAL_MULTIPLIER[season];
  return Math.round(baseAQI * multiplier);
}

/**
 * Generate personalized recommendations based on user profile
 */
export function generateRecommendations(profile, footprint, indoorAQI) {
  const recommendations = [];

  // Transport recommendations
  const transportFactor = TRANSPORT_EMISSIONS[profile.transportMode]?.factor || 0;
  if (transportFactor > 0.1 && profile.dailyKm > 5) {
    recommendations.push({
      category: 'transport',
      icon: '🚌',
      title: 'Switch to public transport 2 days/week',
      impact: `Save ~${(footprint.transport * 0.4 * 2 / 7).toFixed(1)} kg CO2/day`,
      effort: 'Medium',
      savings: `₹${Math.round(profile.dailyKm * 5 * 2 * 4)}/month fuel savings`,
    });
  }
  if (profile.dailyKm > 3 && profile.dailyKm <= 10) {
    recommendations.push({
      category: 'transport',
      icon: '🚲',
      title: 'Cycle for short trips under 5 km',
      impact: `Save ~${(transportFactor * 5).toFixed(1)} kg CO2/trip`,
      effort: 'Easy',
      savings: 'Better fitness + zero fuel cost',
    });
  }
  if (transportFactor > 0.15) {
    recommendations.push({
      category: 'transport',
      icon: '🚗',
      title: 'Start carpooling with colleagues',
      impact: `Save ~${(footprint.transport * 0.5).toFixed(1)} kg CO2/day`,
      effort: 'Easy',
      savings: `₹${Math.round(profile.dailyKm * 8 * 0.5 * 22)}/month`,
    });
  }

  // Diet recommendations
  if (['heavy_non_veg', 'moderate_non_veg'].includes(profile.dietType)) {
    recommendations.push({
      category: 'diet',
      icon: '🥗',
      title: 'Try Meatless Mondays & Thursdays',
      impact: `Save ~${((footprint.diet - DIET_EMISSIONS.vegetarian.factor) * 2 / 7).toFixed(1)} kg CO2/day`,
      effort: 'Easy',
      savings: '₹200-500/week on groceries',
    });
  }
  recommendations.push({
    category: 'diet',
    icon: '🌾',
    title: 'Buy seasonal & local produce from mandis',
    impact: 'Save ~0.5-1.0 kg CO2/day from reduced transport',
    effort: 'Easy',
    savings: '20-30% cheaper than supermarket imports',
  });

  // Energy recommendations
  if (profile.applianceUsage?.ac_1ton > 6 || profile.applianceUsage?.ac_1_5ton > 6) {
    recommendations.push({
      category: 'energy',
      icon: '❄️',
      title: 'Set AC to 24°C with ceiling fan combo',
      impact: `Save ~${(footprint.energy * 0.3).toFixed(1)} kg CO2/day`,
      effort: 'Easy',
      savings: '₹500-1500/month on electricity',
    });
  }
  recommendations.push({
    category: 'energy',
    icon: '💡',
    title: 'Switch remaining bulbs to 5-star LED',
    impact: 'Save ~75% on lighting energy',
    effort: 'Easy',
    savings: '₹200-400/month',
  });
  if (profile.gridType === 'coal_grid' || profile.gridType === 'mixed_grid') {
    recommendations.push({
      category: 'energy',
      icon: '☀️',
      title: 'Explore rooftop solar (PM Surya Ghar scheme)',
      impact: `Save ~${(footprint.energy * 0.7).toFixed(1)} kg CO2/day`,
      effort: 'High (one-time setup)',
      savings: '₹1000-3000/month + govt. subsidy up to ₹78,000',
    });
  }

  // Indoor AQI recommendations
  if (indoorAQI > 100) {
    recommendations.push({
      category: 'air_quality',
      icon: '🌿',
      title: 'Add 5-8 air-purifying plants (Snake Plant, Areca Palm)',
      impact: `Reduce indoor AQI by ~12-20 points`,
      effort: 'Easy',
      savings: '₹500-1000 one-time investment',
    });
  }
  if (profile.indoorFactors?.cookingMethod === 'lpg_no_chimney') {
    recommendations.push({
      category: 'air_quality',
      icon: '🍳',
      title: 'Install kitchen chimney or exhaust fan',
      impact: 'Reduce cooking pollutants by ~65%',
      effort: 'Medium',
      savings: 'Significantly better respiratory health',
    });
  }
  if (profile.indoorFactors?.ventilation === 'poor') {
    recommendations.push({
      category: 'air_quality',
      icon: '🪟',
      title: 'Create cross-ventilation paths',
      impact: 'Reduce indoor pollution by ~40%',
      effort: 'Easy',
      savings: 'Open opposite windows for 30 min morning & evening',
    });
  }
  if (profile.indoorFactors?.incense === 'daily') {
    recommendations.push({
      category: 'air_quality',
      icon: '🕯️',
      title: 'Switch to natural essential oil diffuser',
      impact: 'Eliminate ~25 AQI points of indoor pollution',
      effort: 'Easy',
      savings: 'Better air + similar aromatic benefits',
    });
  }

  // Waste & lifestyle
  recommendations.push({
    category: 'lifestyle',
    icon: '♻️',
    title: 'Start composting kitchen waste',
    impact: 'Divert ~60% of household waste from landfill',
    effort: 'Medium',
    savings: 'Free compost for balcony garden',
  });

  return recommendations;
}

/**
 * Calculate the impact score (0-100) for overall sustainability
 */
export function calculateSustainabilityScore(footprint, indoorAQI) {
  // Lower footprint = higher score, lower indoor AQI = higher score
  const footprintScore = Math.max(0, 100 - (footprint.total / 15) * 100); // 15 kg/day = 0 score
  const aqiScore = Math.max(0, 100 - (indoorAQI / 300) * 100);

  // Weighted average
  const overall = Math.round(footprintScore * 0.6 + aqiScore * 0.4);
  return Math.max(0, Math.min(100, overall));
}

/**
 * Get sustainability grade based on score
 */
export function getSustainabilityGrade(score) {
  if (score >= 85) return { grade: 'A+', label: 'Eco Champion 🌟', color: '#10b981' };
  if (score >= 70) return { grade: 'A', label: 'Green Leader 🌿', color: '#34d399' };
  if (score >= 55) return { grade: 'B', label: 'Eco-Conscious 🌱', color: '#fbbf24' };
  if (score >= 40) return { grade: 'C', label: 'Room to Grow 🌾', color: '#f97316' };
  if (score >= 25) return { grade: 'D', label: 'Getting Started 🌍', color: '#ef4444' };
  return { grade: 'F', label: 'High Impact ⚠️', color: '#991b1b' };
}

/**
 * Generate a daily low-emission routine based on profile
 */
export function generateDailyRoutine(profile, season) {
  const routine = [];

  // Morning
  routine.push({
    time: '6:00 AM',
    activity: 'Wake up & open windows for 30 min cross-ventilation',
    icon: '🌅',
    impact: 'Flushes overnight indoor pollutants',
    category: 'air_quality',
  });
  routine.push({
    time: '6:30 AM',
    activity: season === 'winter' ? 'Indoor yoga/exercise (avoid outdoor in high AQI)' : 'Morning walk or cycle in nearby park',
    icon: '🧘',
    impact: 'Zero-emission exercise',
    category: 'health',
  });
  routine.push({
    time: '7:30 AM',
    activity: 'Cook breakfast with lid on (saves 25% gas) + run exhaust',
    icon: '🍳',
    impact: 'Reduces cooking emissions + improves indoor air',
    category: 'energy',
  });

  // Commute
  const transportLabel = TRANSPORT_EMISSIONS[profile.transportMode]?.label || 'your transport';
  if (TRANSPORT_EMISSIONS[profile.transportMode]?.factor > 0.05) {
    routine.push({
      time: '9:00 AM',
      activity: `Commute via ${transportLabel} — consider carpooling or metro 2x/week`,
      icon: '🚗',
      impact: `Current: ${(TRANSPORT_EMISSIONS[profile.transportMode]?.factor * profile.dailyKm).toFixed(1)} kg CO2`,
      category: 'transport',
    });
  } else {
    routine.push({
      time: '9:00 AM',
      activity: `Commute via ${transportLabel} — great low-emission choice!`,
      icon: '🌿',
      impact: 'Minimal carbon footprint',
      category: 'transport',
    });
  }

  // Work hours
  routine.push({
    time: '10:00 AM',
    activity: 'Work: use natural light near windows, laptop on power-saver mode',
    icon: '💻',
    impact: 'Saves ~15% work energy consumption',
    category: 'energy',
  });
  routine.push({
    time: '1:00 PM',
    activity: 'Lunch: home-cooked tiffin with seasonal veggies > food delivery',
    icon: '🥗',
    impact: 'Saves ~0.3 kg CO2 + eliminates packaging waste',
    category: 'diet',
  });

  // Evening
  routine.push({
    time: '6:00 PM',
    activity: season === 'summer' ? 'Set AC to 24°C + ceiling fan combo' : 'Use natural ventilation, avoid heater where possible',
    icon: season === 'summer' ? '❄️' : '🪟',
    impact: 'Optimal temperature = 30-40% less energy',
    category: 'energy',
  });
  routine.push({
    time: '7:00 PM',
    activity: 'Water indoor plants (they filtered your air all day!)',
    icon: '🌿',
    impact: 'Maintaining your natural air purifiers',
    category: 'air_quality',
  });
  routine.push({
    time: '8:00 PM',
    activity: 'Dinner: batch-cook for tomorrow + compost scraps',
    icon: '🍲',
    impact: 'Reduces next-day cooking energy by 50%',
    category: 'diet',
  });

  // Night
  routine.push({
    time: '10:00 PM',
    activity: 'Switch off all standby electronics at power strip',
    icon: '🔌',
    impact: 'Saves 5-10% phantom electricity load',
    category: 'energy',
  });
  routine.push({
    time: '10:30 PM',
    activity: 'Sleep with fan instead of AC (spring/autumn) or AC at 26°C',
    icon: '😴',
    impact: `Saves ~${profile.applianceUsage?.ac_1_5ton ? '4.5' : '3.0'} kWh overnight`,
    category: 'energy',
  });

  return routine;
}
