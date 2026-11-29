import React, { useState } from 'react';
import { MapPin, Car, Utensils, Zap, Wind, ChevronRight, ChevronLeft, Check } from 'lucide-react';
import { INDIAN_CITIES, TRANSPORT_EMISSIONS, DIET_EMISSIONS, ENERGY_EMISSIONS, APPLIANCES, INDOOR_AQ_FACTORS } from '../data/constants';
import { sanitizeNumber, validateProfile } from '../utils/security';

const STEPS = [
  { id: 'location', label: 'Location', icon: MapPin },
  { id: 'transport', label: 'Transport', icon: Car },
  { id: 'diet', label: 'Diet & Food', icon: Utensils },
  { id: 'energy', label: 'Energy', icon: Zap },
  { id: 'indoor', label: 'Indoor Air', icon: Wind },
];

export default function UserProfileForm({ initialProfile, onSubmit }) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState(() => validateProfile(initialProfile));
  const [citySearch, setCitySearch] = useState(initialProfile.city?.name || '');

  const filteredCities = INDIAN_CITIES.filter((c) =>
    c.name.toLowerCase().includes(citySearch.toLowerCase()) ||
    c.zone.toLowerCase().includes(citySearch.toLowerCase())
  );

  const updateProfile = (key, value) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
  };

  const updateAppliance = (key, value) => {
    setProfile((prev) => ({
      ...prev,
      applianceUsage: {
        ...prev.applianceUsage,
        [key]: sanitizeNumber(value, 0, 24, 0),
      },
    }));
  };

  const updateIndoorFactor = (key, value) => {
    setProfile((prev) => ({
      ...prev,
      indoorFactors: { ...prev.indoorFactors, [key]: value },
    }));
  };

  const canProceed = () => {
    if (step === 0) return profile.city !== null;
    return true;
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
    else onSubmit(validateProfile(profile));
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden animate-slide-up">
      {/* Accessible Step indicator */}
      <div className="bg-gradient-primary px-6 py-5">
        <h3 className="text-xl font-bold text-white mb-4">Tell us about your lifestyle</h3>
        <div role="tablist" aria-label="Profiling steps" className="flex gap-2">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const isCurrent = i === step;
            const isCompleted = i < step;

            return (
              <button
                key={s.id}
                role="tab"
                id={`tab-${s.id}`}
                aria-controls={`panel-${s.id}`}
                aria-selected={isCurrent}
                aria-label={`Step ${i + 1}: ${s.label}`}
                onClick={() => i <= step && setStep(i)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none ${
                  isCurrent
                    ? 'bg-white text-emerald-800 shadow-md ring-2 ring-white/40'
                    : isCompleted
                    ? 'bg-emerald-700/60 text-white hover:bg-emerald-700'
                    : 'bg-emerald-800/40 text-emerald-200 cursor-not-allowed'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{s.label}</span>
                {isCompleted && <Check className="w-3 h-3 text-emerald-300" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-6 md:p-8 min-h-[340px]">
        {/* Step 0: Location */}
        {step === 0 && (
          <div
            id="panel-location"
            role="tabpanel"
            aria-labelledby="tab-location"
            className="space-y-4 animate-fade-in"
          >
            <label htmlFor="city-search-input" className="block text-sm font-bold text-slate-800">
              <MapPin className="w-4 h-4 inline mr-1 text-emerald-600" aria-hidden="true" />
              Select your city
            </label>
            <input
              id="city-search-input"
              type="text"
              value={citySearch}
              onChange={(e) => setCitySearch(e.target.value)}
              placeholder="Search Indian cities (e.g. Delhi, Mumbai, Kolkata, Bangalore)..."
              aria-label="Filter city list"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-800 placeholder-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm font-medium"
            />
            <div
              role="radiogroup"
              aria-label="Available cities"
              className="grid grid-cols-2 md:grid-cols-3 gap-2.5 max-h-64 overflow-y-auto pr-1"
            >
              {filteredCities.map((city) => {
                const isSelected = profile.city?.name === city.name;
                return (
                  <button
                    key={city.name}
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      updateProfile('city', city);
                      setCitySearch(city.name);
                    }}
                    className={`text-left px-4 py-3 rounded-xl border text-sm transition-all focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-sm ring-2 ring-emerald-500/20'
                        : 'border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40 text-slate-800'
                    }`}
                  >
                    <span className="font-bold block">{city.name}</span>
                    <span className="text-xs text-slate-600 block">{city.zone}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 1: Transport */}
        {step === 1 && (
          <div
            id="panel-transport"
            role="tabpanel"
            aria-labelledby="tab-transport"
            className="space-y-6 animate-fade-in"
          >
            <div>
              <span className="block text-sm font-bold text-slate-800 mb-2">
                <Car className="w-4 h-4 inline mr-1 text-emerald-600" aria-hidden="true" />
                Primary mode of transport
              </span>
              <div
                role="radiogroup"
                aria-label="Transport modes"
                className="grid grid-cols-2 md:grid-cols-3 gap-2.5"
              >
                {Object.entries(TRANSPORT_EMISSIONS).map(([key, mode]) => {
                  const isSelected = profile.transportMode === key;
                  return (
                    <button
                      key={key}
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => updateProfile('transportMode', key)}
                      className={`text-left px-4 py-3 rounded-xl border text-sm transition-all focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-sm ring-2 ring-emerald-500/20'
                          : 'border-slate-200 hover:border-emerald-300 text-slate-800'
                      }`}
                    >
                      <span className="text-lg mr-1.5" role="img" aria-label={mode.label}>
                        {mode.icon}
                      </span>
                      <span className="font-bold">{mode.label}</span>
                      <span className="text-xs text-slate-600 block">{mode.factor} kg CO₂/km</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2">
              <label htmlFor="commute-slider" className="block text-sm font-bold text-slate-800 mb-2">
                Daily commute distance:{' '}
                <span className="text-emerald-700 font-extrabold">{profile.dailyKm} km</span>
              </label>
              <input
                id="commute-slider"
                type="range"
                min="0"
                max="100"
                step="1"
                value={profile.dailyKm}
                onChange={(e) => updateProfile('dailyKm', Number(e.target.value))}
                role="slider"
                aria-valuenow={profile.dailyKm}
                aria-valuemin="0"
                aria-valuemax="100"
                aria-label="Daily commute distance in kilometers"
                className="w-full h-2.5 rounded-full bg-slate-200 appearance-none cursor-pointer accent-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              />
              <div className="flex justify-between text-xs font-semibold text-slate-600 mt-1.5">
                <span>0 km (Remote/WFH)</span>
                <span>50 km</span>
                <span>100 km</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Diet */}
        {step === 2 && (
          <div
            id="panel-diet"
            role="tabpanel"
            aria-labelledby="tab-diet"
            className="space-y-4 animate-fade-in"
          >
            <span className="block text-sm font-bold text-slate-800 mb-2">
              <Utensils className="w-4 h-4 inline mr-1 text-emerald-600" aria-hidden="true" />
              Your dietary preference
            </span>
            <div
              role="radiogroup"
              aria-label="Dietary preferences"
              className="grid grid-cols-1 md:grid-cols-2 gap-3"
            >
              {Object.entries(DIET_EMISSIONS).map(([key, diet]) => {
                const isSelected = profile.dietType === key;
                return (
                  <button
                    key={key}
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => updateProfile('dietType', key)}
                    className={`text-left px-5 py-4 rounded-xl border transition-all focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-sm ring-2 ring-emerald-500/20'
                        : 'border-slate-200 hover:border-emerald-300 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl" role="img" aria-label={diet.label}>
                        {diet.icon}
                      </span>
                      <div>
                        <span className="font-bold text-sm block">{diet.label}</span>
                        <span className="text-xs text-slate-600 block">{diet.factor} kg CO₂/day</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Energy */}
        {step === 3 && (
          <div
            id="panel-energy"
            role="tabpanel"
            aria-labelledby="tab-energy"
            className="space-y-6 animate-fade-in"
          >
            <div>
              <span className="block text-sm font-bold text-slate-800 mb-2">
                <Zap className="w-4 h-4 inline mr-1 text-emerald-600" aria-hidden="true" />
                Electricity grid type
              </span>
              <div
                role="radiogroup"
                aria-label="Electricity grid sources"
                className="grid grid-cols-1 md:grid-cols-2 gap-2.5"
              >
                {Object.entries(ENERGY_EMISSIONS)
                  .filter(([k]) => k.includes('grid') || k === 'solar_home')
                  .map(([key, e]) => {
                    const isSelected = profile.gridType === key;
                    return (
                      <button
                        key={key}
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => updateProfile('gridType', key)}
                        className={`text-left px-4 py-3 rounded-xl border text-sm transition-all focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
                          isSelected
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-900 shadow-sm ring-2 ring-emerald-500/20'
                            : 'border-slate-200 hover:border-emerald-300 text-slate-800'
                        }`}
                      >
                        <span className="font-bold block">{e.label}</span>
                        <span className="text-xs text-slate-600 block">
                          {e.factor} {e.perUnit}
                        </span>
                      </button>
                    );
                  })}
              </div>
            </div>

            <div>
              <span className="block text-sm font-bold text-slate-800 mb-3">
                Daily appliance usage (hours/day)
              </span>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
                {Object.entries(APPLIANCES).map(([key, app]) => (
                  <div key={key} className="flex flex-col gap-1">
                    <label htmlFor={`app-${key}`} className="text-xs font-bold text-slate-700">
                      {app.label}
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        id={`app-${key}`}
                        type="number"
                        min="0"
                        max="24"
                        step="0.5"
                        value={profile.applianceUsage[key] || 0}
                        onChange={(e) => updateAppliance(key, e.target.value)}
                        className="w-24 px-3 py-1.5 rounded-lg border border-slate-300 text-slate-900 text-sm font-semibold focus:border-emerald-600 focus:ring-1 focus:ring-emerald-500 outline-none"
                      />
                      <span className="text-xs font-medium text-slate-600">hrs</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-sm font-bold text-slate-800 mb-2">Cooking fuel setup</span>
              <div role="radiogroup" aria-label="Cooking fuel" className="flex gap-3">
                {[
                  ['lpg', '🔥 LPG'],
                  ['induction', '⚡ Induction'],
                  ['both', '🍳 Both'],
                ].map(([val, label]) => {
                  const isSelected = profile.cookingFuel === val;
                  return (
                    <button
                      key={val}
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => updateProfile('cookingFuel', val)}
                      className={`px-4 py-2 rounded-xl border text-sm font-bold transition-all focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-500'
                          : 'border-slate-200 hover:border-emerald-300 text-slate-800'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Indoor Air Quality */}
        {step === 4 && (
          <div
            id="panel-indoor"
            role="tabpanel"
            aria-labelledby="tab-indoor"
            className="space-y-6 animate-fade-in"
          >
            <div>
              <span className="text-sm font-bold text-slate-800 mb-2 block">
                <Wind className="w-4 h-4 inline mr-1 text-emerald-600" aria-hidden="true" />
                Kitchen ventilation setup
              </span>
              <div role="radiogroup" aria-label="Kitchen cooking setup" className="grid grid-cols-2 gap-2.5">
                {Object.entries(INDOOR_AQ_FACTORS.cooking_method).map(([key, v]) => {
                  const isSelected = profile.indoorFactors.cookingMethod === key;
                  return (
                    <button
                      key={key}
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => updateIndoorFactor('cookingMethod', key)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                          : 'border-slate-200 hover:border-emerald-300 text-slate-800'
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="text-sm font-bold text-slate-800 mb-2 block">Home cross-ventilation</span>
              <div role="radiogroup" aria-label="Ventilation type" className="grid grid-cols-2 gap-2.5">
                {Object.entries(INDOOR_AQ_FACTORS.ventilation).map(([key, v]) => {
                  const isSelected = profile.indoorFactors.ventilation === key;
                  return (
                    <button
                      key={key}
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => updateIndoorFactor('ventilation', key)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                          : 'border-slate-200 hover:border-emerald-300 text-slate-800'
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="text-sm font-bold text-slate-800 mb-2 block">Living indoor plants</span>
              <div role="radiogroup" aria-label="Indoor plants count" className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {Object.entries(INDOOR_AQ_FACTORS.indoor_plants).map(([key, v]) => {
                  const isSelected = profile.indoorFactors.indoorPlants === key;
                  return (
                    <button
                      key={key}
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => updateIndoorFactor('indoorPlants', key)}
                      className={`text-left px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                          : 'border-slate-200 hover:border-emerald-300 text-slate-800'
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <span className="text-xs font-bold text-slate-700 mb-2 block">Cleaning products</span>
                {Object.entries(INDOOR_AQ_FACTORS.cleaning_products).map(([key, v]) => (
                  <button
                    key={key}
                    onClick={() => updateIndoorFactor('cleaningProducts', key)}
                    className={`w-full text-left px-3 py-2 rounded-lg border text-xs mb-1.5 font-medium transition-all focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
                      profile.indoorFactors.cleaningProducts === key
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                        : 'border-slate-200 hover:border-emerald-300 text-slate-800'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
              <div>
                <span className="text-xs font-bold text-slate-700 mb-2 block">Smoking exposure</span>
                {Object.entries(INDOOR_AQ_FACTORS.smoking).map(([key, v]) => (
                  <button
                    key={key}
                    onClick={() => updateIndoorFactor('smoking', key)}
                    className={`w-full text-left px-3 py-2 rounded-lg border text-xs mb-1.5 font-medium transition-all focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
                      profile.indoorFactors.smoking === key
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                        : 'border-slate-200 hover:border-emerald-300 text-slate-800'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
              <div>
                <span className="text-xs font-bold text-slate-700 mb-2 block">Incense / Agarbatti</span>
                {Object.entries(INDOOR_AQ_FACTORS.incense).map(([key, v]) => (
                  <button
                    key={key}
                    onClick={() => updateIndoorFactor('incense', key)}
                    className={`w-full text-left px-3 py-2 rounded-lg border text-xs mb-1.5 font-medium transition-all focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
                      profile.indoorFactors.incense === key
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                        : 'border-slate-200 hover:border-emerald-300 text-slate-800'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Accessible Navigation Controls */}
      <div className="px-6 md:px-8 pb-6 flex justify-between items-center border-t border-slate-100 pt-4">
        <button
          onClick={handleBack}
          disabled={step === 0}
          aria-label="Previous step"
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:outline-none ${
            step === 0
              ? 'text-slate-300 cursor-not-allowed'
              : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          Back
        </button>

        <button
          onClick={handleNext}
          disabled={!canProceed()}
          aria-label={step === STEPS.length - 1 ? 'Generate my environmental report' : 'Next step'}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${
            canProceed()
              ? 'bg-emerald-600 text-white shadow-lg hover:bg-emerald-700 hover:shadow-xl hover:scale-105'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {step === STEPS.length - 1 ? (
            <>
              Generate My Report
              <Check className="w-4 h-4" aria-hidden="true" />
            </>
          ) : (
            <>
              Next
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
