// Indian cities with baseline AQI, climate, and sustainability data
export const INDIAN_CITIES = [
  { name: 'Delhi', zone: 'North Zone', lat: 28.6139, lon: 77.2090, baseAQI: 185, climate: 'semi-arid', avgTemp: 25, population: 32941000 },
  { name: 'Mumbai', zone: 'West Zone', lat: 19.0760, lon: 72.8777, baseAQI: 120, climate: 'tropical', avgTemp: 27, population: 21297000 },
  { name: 'Bangalore', zone: 'South Zone', lat: 12.9716, lon: 77.5946, baseAQI: 85, climate: 'tropical-savanna', avgTemp: 24, population: 13193000 },
  { name: 'Chennai', zone: 'South Zone', lat: 13.0827, lon: 80.2707, baseAQI: 95, climate: 'tropical-wet-dry', avgTemp: 29, population: 11503000 },
  { name: 'Kolkata', zone: 'East Zone', lat: 22.5726, lon: 88.3639, baseAQI: 140, climate: 'tropical-wet-dry', avgTemp: 27, population: 15134000 },
  { name: 'Hyderabad', zone: 'South Zone', lat: 17.3850, lon: 78.4867, baseAQI: 100, climate: 'tropical-wet-dry', avgTemp: 27, population: 10534000 },
  { name: 'Pune', zone: 'West Zone', lat: 18.5204, lon: 73.8567, baseAQI: 90, climate: 'tropical-wet-dry', avgTemp: 25, population: 7764000 },
  { name: 'Ahmedabad', zone: 'West Zone', lat: 23.0225, lon: 72.5714, baseAQI: 130, climate: 'semi-arid', avgTemp: 27, population: 8450000 },
  { name: 'Jaipur', zone: 'North Zone', lat: 26.9124, lon: 75.7873, baseAQI: 145, climate: 'semi-arid', avgTemp: 26, population: 4107000 },
  { name: 'Lucknow', zone: 'North Zone', lat: 26.8467, lon: 80.9462, baseAQI: 170, climate: 'humid-subtropical', avgTemp: 26, population: 3741000 },
  { name: 'Chandigarh', zone: 'North Zone', lat: 30.7333, lon: 76.7794, baseAQI: 110, climate: 'humid-subtropical', avgTemp: 24, population: 1158000 },
  { name: 'Bhopal', zone: 'Central Zone', lat: 23.2599, lon: 77.4126, baseAQI: 125, climate: 'humid-subtropical', avgTemp: 25, population: 2371000 },
  { name: 'Kochi', zone: 'South Zone', lat: 9.9312, lon: 76.2673, baseAQI: 60, climate: 'tropical-monsoon', avgTemp: 28, population: 2120000 },
  { name: 'Visakhapatnam', zone: 'South Zone', lat: 17.6868, lon: 83.2185, baseAQI: 75, climate: 'tropical-wet-dry', avgTemp: 28, population: 2035000 },
  { name: 'Guwahati', zone: 'Northeast Zone', lat: 26.1445, lon: 91.7362, baseAQI: 95, climate: 'humid-subtropical', avgTemp: 23, population: 1120000 },
  { name: 'Patna', zone: 'East Zone', lat: 25.6093, lon: 85.1376, baseAQI: 165, climate: 'humid-subtropical', avgTemp: 26, population: 2714000 },
  { name: 'Indore', zone: 'Central Zone', lat: 22.7196, lon: 75.8577, baseAQI: 105, climate: 'humid-subtropical', avgTemp: 25, population: 3167000 },
  { name: 'Coimbatore', zone: 'South Zone', lat: 11.0168, lon: 76.9558, baseAQI: 65, climate: 'tropical-wet-dry', avgTemp: 27, population: 2151000 },
  { name: 'Nagpur', zone: 'Central Zone', lat: 21.1458, lon: 79.0882, baseAQI: 110, climate: 'tropical-wet-dry', avgTemp: 27, population: 2893000 },
  { name: 'Surat', zone: 'West Zone', lat: 21.1702, lon: 72.8311, baseAQI: 115, climate: 'tropical-wet-dry', avgTemp: 27, population: 7784000 },
];

// Transport mode emission factors (kg CO2 per km)
export const TRANSPORT_EMISSIONS = {
  car_petrol: { factor: 0.192, label: 'Petrol Car', icon: '🚗' },
  car_diesel: { factor: 0.171, label: 'Diesel Car', icon: '🚙' },
  car_cng: { factor: 0.130, label: 'CNG Car', icon: '🚕' },
  motorcycle: { factor: 0.103, label: 'Motorcycle', icon: '🏍️' },
  auto_rickshaw: { factor: 0.060, label: 'Auto Rickshaw', icon: '🛺' },
  bus: { factor: 0.029, label: 'Public Bus', icon: '🚌' },
  metro: { factor: 0.015, label: 'Metro Rail', icon: '🚇' },
  train: { factor: 0.010, label: 'Train', icon: '🚆' },
  cycle: { factor: 0.000, label: 'Bicycle', icon: '🚲' },
  walk: { factor: 0.000, label: 'Walking', icon: '🚶' },
  ev_car: { factor: 0.050, label: 'Electric Car', icon: '⚡' },
  ev_scooter: { factor: 0.012, label: 'E-Scooter', icon: '🛵' },
};

// Diet types and their daily CO2 emissions (kg CO2/day)
export const DIET_EMISSIONS = {
  heavy_non_veg: { factor: 7.19, label: 'Heavy Non-Veg (meat daily)', icon: '🥩' },
  moderate_non_veg: { factor: 5.63, label: 'Moderate Non-Veg (3-4x/week)', icon: '🍗' },
  light_non_veg: { factor: 4.16, label: 'Light Non-Veg (1-2x/week)', icon: '🥚' },
  pescatarian: { factor: 3.91, label: 'Pescatarian (fish only)', icon: '🐟' },
  vegetarian: { factor: 3.81, label: 'Vegetarian', icon: '🥗' },
  vegan: { factor: 2.89, label: 'Vegan', icon: '🌱' },
};

// Home energy sources and their emission factors
export const ENERGY_EMISSIONS = {
  coal_grid: { factor: 0.82, label: 'Coal-Heavy Grid (North/East India)', perUnit: 'kg CO2/kWh' },
  mixed_grid: { factor: 0.70, label: 'Mixed Grid (National Average)', perUnit: 'kg CO2/kWh' },
  renewable_mix: { factor: 0.40, label: 'Renewable-Heavy Region (South/West)', perUnit: 'kg CO2/kWh' },
  solar_home: { factor: 0.05, label: 'Rooftop Solar + Grid', perUnit: 'kg CO2/kWh' },
  lpg_cooking: { factor: 2.98, label: 'LPG Cylinder (14.2 kg)', perUnit: 'kg CO2/cylinder' },
  induction: { factor: 0.00, label: 'Induction Cooking (electric)', perUnit: 'uses grid factor' },
};

// Appliance power consumption (watts) and typical daily usage (hours)
export const APPLIANCES = {
  ac_1ton: { watts: 1200, typicalHours: 8, label: '1-Ton AC' },
  ac_1_5ton: { watts: 1700, typicalHours: 8, label: '1.5-Ton AC' },
  fan: { watts: 75, typicalHours: 12, label: 'Ceiling Fan' },
  cooler: { watts: 200, typicalHours: 10, label: 'Air Cooler' },
  fridge: { watts: 150, typicalHours: 24, label: 'Refrigerator' },
  washing_machine: { watts: 500, typicalHours: 1, label: 'Washing Machine' },
  geyser: { watts: 2000, typicalHours: 0.5, label: 'Water Geyser' },
  tv: { watts: 100, typicalHours: 4, label: 'Television' },
  laptop: { watts: 65, typicalHours: 8, label: 'Laptop' },
  led_light: { watts: 10, typicalHours: 6, label: 'LED Bulb (each)' },
};

// Indoor air quality factors
export const INDOOR_AQ_FACTORS = {
  cooking_method: {
    lpg_no_chimney: { impact: 45, label: 'LPG without chimney/exhaust' },
    lpg_with_chimney: { impact: 15, label: 'LPG with chimney/exhaust' },
    induction: { impact: 5, label: 'Induction cooktop' },
    biomass: { impact: 80, label: 'Biomass/wood (traditional chulha)' },
  },
  ventilation: {
    poor: { multiplier: 1.5, label: 'Poor (windows closed, no exhaust)' },
    moderate: { multiplier: 1.0, label: 'Moderate (some windows open)' },
    good: { multiplier: 0.6, label: 'Good (cross ventilation, exhaust fans)' },
    excellent: { multiplier: 0.4, label: 'Excellent (air purifier + ventilation)' },
  },
  indoor_plants: {
    none: { reduction: 0, label: 'No indoor plants' },
    few: { reduction: 5, label: '1-3 plants' },
    moderate: { reduction: 12, label: '4-8 plants' },
    many: { reduction: 20, label: '9+ plants (green wall)' },
  },
  cleaning_products: {
    chemical: { impact: 15, label: 'Chemical-based cleaners' },
    mixed: { impact: 8, label: 'Mix of chemical & natural' },
    natural: { impact: 2, label: 'Natural/eco-friendly cleaners' },
  },
  smoking: {
    indoor: { impact: 60, label: 'Smoking indoors' },
    balcony: { impact: 15, label: 'Smoking on balcony' },
    none: { impact: 0, label: 'No smoking' },
  },
  incense: {
    daily: { impact: 25, label: 'Daily agarbatti/dhoop' },
    occasional: { impact: 10, label: 'Occasional incense' },
    none: { impact: 0, label: 'No incense' },
  },
};

// Air-purifying indoor plants suitable for Indian homes
export const AIR_PURIFYING_PLANTS = [
  { name: 'Money Plant (Pothos)', pollutants: ['formaldehyde', 'xylene', 'benzene'], care: 'Low light, water weekly', availability: 'Very Common' },
  { name: 'Snake Plant (Sansevieria)', pollutants: ['formaldehyde', 'nitrogen oxide', 'benzene'], care: 'Low light, water bi-weekly', availability: 'Very Common' },
  { name: 'Areca Palm', pollutants: ['formaldehyde', 'xylene', 'toluene'], care: 'Indirect light, water twice/week', availability: 'Common' },
  { name: 'Peace Lily', pollutants: ['ammonia', 'benzene', 'formaldehyde'], care: 'Low light, keep soil moist', availability: 'Common' },
  { name: 'Aloe Vera', pollutants: ['formaldehyde', 'benzene'], care: 'Bright light, water sparingly', availability: 'Very Common' },
  { name: 'Spider Plant', pollutants: ['carbon monoxide', 'formaldehyde', 'xylene'], care: 'Indirect light, water weekly', availability: 'Common' },
  { name: 'Rubber Plant', pollutants: ['formaldehyde', 'bacteria', 'mold spores'], care: 'Bright indirect light, water weekly', availability: 'Common' },
  { name: 'Boston Fern', pollutants: ['formaldehyde', 'xylene', 'toluene'], care: 'Indirect light, keep humid', availability: 'Moderate' },
  { name: 'Bamboo Palm', pollutants: ['benzene', 'trichloroethylene', 'formaldehyde'], care: 'Indirect light, water regularly', availability: 'Moderate' },
  { name: 'Tulsi (Holy Basil)', pollutants: ['carbon monoxide', 'sulfur dioxide'], care: 'Bright sunlight, water daily', availability: 'Very Common' },
];

// Sustainable alternatives for common Indian lifestyle choices
export const SUSTAINABLE_ALTERNATIVES = {
  transport: [
    { current: 'Daily solo car commute', alternative: 'Carpool with 2+ people', savings: '50-65% emissions', difficulty: 'Easy' },
    { current: 'Short car trips (< 5 km)', alternative: 'Cycle or e-scooter', savings: '90-100% emissions', difficulty: 'Easy' },
    { current: 'Inter-city flights (< 500 km)', alternative: 'Train (Vande Bharat/Shatabdi)', savings: '70-85% emissions', difficulty: 'Medium' },
    { current: 'Auto rickshaw for daily commute', alternative: 'Electric auto or metro', savings: '60-80% emissions', difficulty: 'Easy' },
  ],
  food: [
    { current: 'Daily paneer/cheese dishes', alternative: 'Replace 3x/week with legume-based protein', savings: '0.8 kg CO2/day', difficulty: 'Easy' },
    { current: 'Imported fruits/snacks', alternative: 'Seasonal, locally-sourced produce', savings: '0.5-1.2 kg CO2/day', difficulty: 'Easy' },
    { current: 'Bottled water', alternative: 'RO filter at home + reusable bottle', savings: '100+ bottles/year plastic waste', difficulty: 'Easy' },
    { current: 'Food delivery (3+ times/week)', alternative: 'Batch cook + tiffin service', savings: '0.3 kg CO2/meal + packaging waste', difficulty: 'Medium' },
  ],
  energy: [
    { current: 'AC at 18-20°C', alternative: 'Set AC to 24-26°C + ceiling fan', savings: '25-40% cooling energy', difficulty: 'Easy' },
    { current: 'Incandescent/CFL bulbs', alternative: 'LED bulbs throughout', savings: '75-80% lighting energy', difficulty: 'Easy' },
    { current: 'Geyser running 30+ min', alternative: 'Solar water heater / instant geyser (5 min)', savings: '70-80% water heating', difficulty: 'Medium' },
    { current: 'Standby electronics', alternative: 'Smart power strips / switch off at plug', savings: '5-10% total electricity', difficulty: 'Easy' },
  ],
  waste: [
    { current: 'Single-use plastic bags', alternative: 'Cotton/jute bags (keep in car/bag)', savings: '500+ bags/year', difficulty: 'Easy' },
    { current: 'Mixed waste disposal', alternative: 'Segregate wet/dry/e-waste', savings: '60-80% landfill diversion', difficulty: 'Easy' },
    { current: 'Dispose kitchen waste', alternative: 'Compost pit / Terrace garden composting', savings: '100+ kg compost/year', difficulty: 'Medium' },
    { current: 'Fast fashion purchases', alternative: 'Thrift stores + quality basics', savings: '10-15 kg CO2/garment', difficulty: 'Medium' },
  ],
};

// AQI breakpoints and categories
export const AQI_CATEGORIES = [
  { min: 0, max: 50, label: 'Good', color: '#10b981', bgColor: '#ecfdf5', advice: 'Air quality is satisfactory. Enjoy outdoor activities!' },
  { min: 51, max: 100, label: 'Moderate', color: '#f59e0b', bgColor: '#fffbeb', advice: 'Air quality is acceptable. Unusually sensitive people should consider reducing outdoor exertion.' },
  { min: 101, max: 150, label: 'Unhealthy for Sensitive', color: '#f97316', bgColor: '#fff7ed', advice: 'Members of sensitive groups may experience health effects. Reduce prolonged outdoor exertion.' },
  { min: 151, max: 200, label: 'Unhealthy', color: '#ef4444', bgColor: '#fef2f2', advice: 'Everyone may begin to experience health effects. Avoid prolonged outdoor exertion.' },
  { min: 201, max: 300, label: 'Very Unhealthy', color: '#8b5cf6', bgColor: '#faf5ff', advice: 'Health warnings of emergency conditions. Avoid all outdoor exertion. Use air purifier indoors.' },
  { min: 301, max: 500, label: 'Hazardous', color: '#991b1b', bgColor: '#fef2f2', advice: 'Health alert: everyone may experience serious health effects. Stay indoors with purifier.' },
];

// Seasonal AQI variation multipliers for Indian cities
export const SEASONAL_MULTIPLIER = {
  winter: 1.4,     // Oct-Feb: crop burning, inversions
  summer: 0.8,     // Mar-May: better dispersion
  monsoon: 0.5,    // Jun-Sep: rain washes pollutants
  post_monsoon: 1.2 // Sep-Oct: transition
};

export function getCurrentSeason() {
  const month = new Date().getMonth(); // 0-indexed
  if (month >= 2 && month <= 4) return 'summer';
  if (month >= 5 && month <= 8) return 'monsoon';
  if (month === 9) return 'post_monsoon';
  return 'winter'; // Oct-Feb
}

export function getSeasonLabel(season) {
  const labels = {
    winter: '❄️ Winter (Oct-Feb)',
    summer: '☀️ Summer (Mar-May)',
    monsoon: '🌧️ Monsoon (Jun-Sep)',
    post_monsoon: '🍂 Post-Monsoon (Sep-Oct)'
  };
  return labels[season] || season;
}
