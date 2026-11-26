import { useState } from 'react';
import { MapPin, Car, Utensils, Zap, Wind, ChevronRight, ChevronLeft, Check } from 'lucide-react';
import { INDIAN_CITIES, TRANSPORT_EMISSIONS, DIET_EMISSIONS, ENERGY_EMISSIONS, APPLIANCES, INDOOR_AQ_FACTORS } from '../data/constants';

const STEPS = [
  { id: 'location', label: 'Location', icon: MapPin },
  { id: 'transport', label: 'Transport', icon: Car },
  { id: 'diet', label: 'Diet & Food', icon: Utensils },
  { id: 'energy', label: 'Energy', icon: Zap },
  { id: 'indoor', label: 'Indoor Air', icon: Wind },
];

export default function UserProfileForm({ initialProfile, onSubmit }) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState({ ...initialProfile });
  const [citySearch, setCitySearch] = useState(initialProfile.city?.name || '');

  const filteredCities = INDIAN_CITIES.filter(c =>
    c.name.toLowerCase().includes(citySearch.toLowerCase()) ||
    c.zone.toLowerCase().includes(citySearch.toLowerCase())
  );

  const updateProfile = (key, value) => {
    setProfile(prev => ({ ...prev, [key]: value }));
  };

  const updateAppliance = (key, value) => {
    setProfile(prev => ({
      ...prev,
      applianceUsage: { ...prev.applianceUsage, [key]: Math.max(0, Number(value)) }
    }));
  };

  const updateIndoorFactor = (key, value) => {
    setProfile(prev => ({
      ...prev,
      indoorFactors: { ...prev.indoorFactors, [key]: value }
    }));
  };

  const canProceed = () => {
    if (step === 0) return profile.city !== null;
    return true;
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
    else onSubmit(profile);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden animate-slide-up">
      {/* Step indicator */}
      <div className="bg-gradient-primary px-6 py-5">
        <h3 className="text-xl font-bold text-white mb-4">Tell us about your lifestyle</h3>
        <div className="flex gap-2">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                onClick={() => i <= step && setStep(i)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  i === step
                    ? 'bg-white text-emerald-700 shadow-md'
                    : i < step
                    ? 'bg-emerald-700/50 text-white'
                    : 'bg-emerald-800/30 text-emerald-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{s.label}</span>
                {i < step && <Check className="w-3 h-3" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-6 md:p-8 min-h-[320px]">
        {/* Step 0: Location */}
        {step === 0 && (
          <div className="space-y-4 animate-fade-in">
            <label className="block text-sm font-semibold text-slate-700">
              <MapPin className="w-4 h-4 inline mr-1" />
              Select your city
            </label>
            <input
              type="text"
              value={citySearch}
              onChange={(e) => setCitySearch(e.target.value)}
              placeholder="Search Indian cities..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none text-sm"
            />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-64 overflow-y-auto pr-1">
              {filteredCities.map(city => (
                <button
                  key={city.name}
                  onClick={() => { updateProfile('city', city); setCitySearch(city.name); }}
                  className={`text-left px-4 py-3 rounded-xl border text-sm transition-all ${
                    profile.city?.name === city.name
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-md ring-2 ring-emerald-500/20'
                      : 'border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/50'
                  }`}
                >
                  <span className="font-medium">{city.name}</span>
                  <span className="text-xs text-slate-400 block">{city.zone}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 1: Transport */}
        {step === 1 && (
          <div className="space-y-5 animate-fade-in">
            <label className="block text-sm font-semibold text-slate-700">
              <Car className="w-4 h-4 inline mr-1" />
              Primary mode of transport
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {Object.entries(TRANSPORT_EMISSIONS).map(([key, mode]) => (
                <button
                  key={key}
                  onClick={() => updateProfile('transportMode', key)}
                  className={`text-left px-4 py-3 rounded-xl border text-sm transition-all ${
                    profile.transportMode === key
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-md ring-2 ring-emerald-500/20'
                      : 'border-slate-100 hover:border-emerald-200'
                  }`}
                >
                  <span className="text-lg mr-1">{mode.icon}</span>
                  <span className="font-medium">{mode.label}</span>
                  <span className="text-xs text-slate-400 block">{mode.factor} kg CO₂/km</span>
                </button>
              ))}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Daily commute distance: <span className="text-emerald-600">{profile.dailyKm} km</span>
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={profile.dailyKm}
                onChange={(e) => updateProfile('dailyKm', Number(e.target.value))}
                className="w-full h-2 rounded-full bg-slate-200 appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>0 km</span>
                <span>50 km</span>
                <span>100 km</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Diet */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <label className="block text-sm font-semibold text-slate-700">
              <Utensils className="w-4 h-4 inline mr-1" />
              Your dietary preference
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {Object.entries(DIET_EMISSIONS).map(([key, diet]) => (
                <button
                  key={key}
                  onClick={() => updateProfile('dietType', key)}
                  className={`text-left px-5 py-4 rounded-xl border transition-all ${
                    profile.dietType === key
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-md ring-2 ring-emerald-500/20'
                      : 'border-slate-100 hover:border-emerald-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{diet.icon}</span>
                    <div>
                      <span className="font-medium text-sm">{diet.label}</span>
                      <span className="text-xs text-slate-400 block">{diet.factor} kg CO₂/day</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Energy */}
        {step === 3 && (
          <div className="space-y-5 animate-fade-in">
            <label className="block text-sm font-semibold text-slate-700">
              <Zap className="w-4 h-4 inline mr-1" />
              Electricity grid type
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {Object.entries(ENERGY_EMISSIONS).filter(([k]) => k.includes('grid') || k === 'solar_home').map(([key, e]) => (
                <button
                  key={key}
                  onClick={() => updateProfile('gridType', key)}
                  className={`text-left px-4 py-3 rounded-xl border text-sm transition-all ${
                    profile.gridType === key
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-md ring-2 ring-emerald-500/20'
                      : 'border-slate-100 hover:border-emerald-200'
                  }`}
                >
                  <span className="font-medium">{e.label}</span>
                  <span className="text-xs text-slate-400 block">{e.factor} {e.perUnit}</span>
                </button>
              ))}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Daily appliance usage (hours/day)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {Object.entries(APPLIANCES).map(([key, app]) => (
                  <div key={key} className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-slate-600">{app.label}</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="0"
                        max="24"
                        step="0.5"
                        value={profile.applianceUsage[key] || 0}
                        onChange={(e) => updateAppliance(key, e.target.value)}
                        className="w-20 px-3 py-1.5 rounded-lg border border-slate-200 text-sm focus:border-emerald-500 outline-none"
                      />
                      <span className="text-xs text-slate-400">hrs</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Cooking fuel</label>
              <div className="flex gap-3">
                {[['lpg', '🔥 LPG'], ['induction', '⚡ Induction'], ['both', '🍳 Both']].map(([val, label]) => (
                  <button
                    key={val}
                    onClick={() => updateProfile('cookingFuel', val)}
                    className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                      profile.cookingFuel === val
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-slate-100 hover:border-emerald-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Indoor Air Quality */}
        {step === 4 && (
          <div className="space-y-5 animate-fade-in">
            <h4 className="text-sm font-semibold text-slate-700 flex items-center gap-1">
              <Wind className="w-4 h-4" /> Indoor Air Quality Factors
            </h4>

            {/* Cooking Method */}
            <div>
              <label className="text-xs font-medium text-slate-600 mb-2 block">Kitchen cooking setup</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(INDOOR_AQ_FACTORS.cooking_method).map(([key, v]) => (
                  <button
                    key={key}
                    onClick={() => updateIndoorFactor('cookingMethod', key)}
                    className={`text-left px-3 py-2 rounded-lg border text-xs transition-all ${
                      profile.indoorFactors.cookingMethod === key
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 ring-1 ring-emerald-500/20'
                        : 'border-slate-100 hover:border-emerald-200'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Ventilation */}
            <div>
              <label className="text-xs font-medium text-slate-600 mb-2 block">Home ventilation</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(INDOOR_AQ_FACTORS.ventilation).map(([key, v]) => (
                  <button
                    key={key}
                    onClick={() => updateIndoorFactor('ventilation', key)}
                    className={`text-left px-3 py-2 rounded-lg border text-xs transition-all ${
                      profile.indoorFactors.ventilation === key
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 ring-1 ring-emerald-500/20'
                        : 'border-slate-100 hover:border-emerald-200'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Indoor Plants */}
            <div>
              <label className="text-xs font-medium text-slate-600 mb-2 block">Indoor plants</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {Object.entries(INDOOR_AQ_FACTORS.indoor_plants).map(([key, v]) => (
                  <button
                    key={key}
                    onClick={() => updateIndoorFactor('indoorPlants', key)}
                    className={`text-left px-3 py-2 rounded-lg border text-xs transition-all ${
                      profile.indoorFactors.indoorPlants === key
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 ring-1 ring-emerald-500/20'
                        : 'border-slate-100 hover:border-emerald-200'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Cleaning, Smoking, Incense */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-medium text-slate-600 mb-2 block">Cleaning products</label>
                {Object.entries(INDOOR_AQ_FACTORS.cleaning_products).map(([key, v]) => (
                  <button
                    key={key}
                    onClick={() => updateIndoorFactor('cleaningProducts', key)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg border text-xs mb-1 transition-all ${
                      profile.indoorFactors.cleaningProducts === key
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-slate-100 hover:border-emerald-200'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 mb-2 block">Smoking</label>
                {Object.entries(INDOOR_AQ_FACTORS.smoking).map(([key, v]) => (
                  <button
                    key={key}
                    onClick={() => updateIndoorFactor('smoking', key)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg border text-xs mb-1 transition-all ${
                      profile.indoorFactors.smoking === key
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-slate-100 hover:border-emerald-200'
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600 mb-2 block">Incense/agarbatti</label>
                {Object.entries(INDOOR_AQ_FACTORS.incense).map(([key, v]) => (
                  <button
                    key={key}
                    onClick={() => updateIndoorFactor('incense', key)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg border text-xs mb-1 transition-all ${
                      profile.indoorFactors.incense === key
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-slate-100 hover:border-emerald-200'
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

      {/* Navigation buttons */}
      <div className="px-6 md:px-8 pb-6 flex justify-between items-center">
        <button
          onClick={handleBack}
          disabled={step === 0}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
            step === 0
              ? 'text-slate-300 cursor-not-allowed'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>

        <button
          onClick={handleNext}
          disabled={!canProceed()}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
            canProceed()
              ? 'bg-emerald-600 text-white shadow-lg hover:bg-emerald-700 hover:shadow-xl hover:scale-105'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {step === STEPS.length - 1 ? (
            <>
              Generate My Report
              <Check className="w-4 h-4" />
            </>
          ) : (
            <>
              Next
              <ChevronRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
