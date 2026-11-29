import React, { memo } from 'react';
import { TrendingUp, TreePine, Car, Zap, Droplets, IndianRupee } from 'lucide-react';
import { getAQICategory } from '../utils/calculations';

export default memo(function ImpactExplainer({ footprint, indoorAQI }) {
  const treesNeeded = Math.round(footprint.yearly / 21);
  const carKmEquivalent = Math.round(footprint.yearly / 0.192);
  const bulbsHours = Math.round((footprint.yearly / 0.70) * 100);
  const potentialSavingsYearly = Math.round(footprint.yearly * 0.30);
  const estimatedMoneySaved = Math.round(potentialSavingsYearly * 12);

  const aqiCat = getAQICategory(indoorAQI);
  const healthRiskReduction = indoorAQI > 100
    ? `Reducing your indoor AQI from ${indoorAQI} to under 80 cuts particulate exposure by ${Math.round(((indoorAQI - 80) / indoorAQI) * 100)}%`
    : `Your indoor AQI of ${indoorAQI} is in a healthy range — maintain it with regular ventilation and plants.`;

  return (
    <div className="space-y-6 animate-fade-in" id="impact-explainer-container">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-emerald-600" aria-hidden="true" />
          What Your Choices Mean
        </h3>
        <p className="text-sm font-medium text-slate-600 mt-1">
          Translating your daily numbers into tangible environmental and financial impact.
        </p>
      </div>

      {/* Real-world equivalents */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          role="region"
          aria-label={`Trees Needed: ${treesNeeded} mature trees per year`}
          className="bg-emerald-50 rounded-3xl border border-emerald-200 p-6 text-center"
        >
          <TreePine className="w-8 h-8 text-emerald-700 mx-auto mb-2" aria-hidden="true" />
          <div className="text-3xl font-black text-emerald-900">{treesNeeded}</div>
          <div className="text-sm font-bold text-emerald-900 mt-0.5">Trees Needed/Year</div>
          <p className="text-xs font-semibold text-emerald-700 mt-1.5">
            To offset your {footprint.yearly} kg CO₂ annual footprint (1 tree ≈ 21 kg CO₂/yr)
          </p>
        </div>

        <div
          role="region"
          aria-label={`Car Distance Equivalent: ${carKmEquivalent.toLocaleString()} kilometers in a petrol car`}
          className="bg-rose-50 rounded-3xl border border-rose-200 p-6 text-center"
        >
          <Car className="w-8 h-8 text-rose-600 mx-auto mb-2" aria-hidden="true" />
          <div className="text-3xl font-black text-rose-900">{carKmEquivalent.toLocaleString()}</div>
          <div className="text-sm font-bold text-rose-900 mt-0.5">km in Petrol Car</div>
          <p className="text-xs font-semibold text-rose-700 mt-1.5">
            Your annual emissions equal driving {carKmEquivalent.toLocaleString()} km
          </p>
        </div>

        <div
          role="region"
          aria-label={`Energy Equivalent: ${(bulbsHours / 1000).toFixed(0)} thousand LED bulb hours`}
          className="bg-amber-50 rounded-3xl border border-amber-200 p-6 text-center"
        >
          <Zap className="w-8 h-8 text-amber-600 mx-auto mb-2" aria-hidden="true" />
          <div className="text-3xl font-black text-amber-900">{(bulbsHours / 1000).toFixed(0)}k</div>
          <div className="text-sm font-bold text-amber-900 mt-0.5">LED Bulb Hours</div>
          <p className="text-xs font-semibold text-amber-700 mt-1.5">
            Energy equivalent of running a 10W LED bulb for {bulbsHours.toLocaleString()} hours
          </p>
        </div>
      </div>

      {/* Achievable 30% reduction scenario */}
      <div className="bg-gradient-to-r from-emerald-700 to-teal-700 rounded-3xl p-6 md:p-8 text-white shadow-lg">
        <h4 className="text-lg font-bold mb-3">🌟 What Happens If You Adopt Just 3–4 Recommendations?</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
            <div className="text-2xl font-black">−{potentialSavingsYearly} kg</div>
            <div className="text-sm font-semibold text-emerald-100">CO₂ saved per year (~30%)</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
            <div className="text-2xl font-black flex items-center gap-1">
              <IndianRupee className="w-5 h-5" aria-hidden="true" />
              {estimatedMoneySaved.toLocaleString()}
            </div>
            <div className="text-sm font-semibold text-emerald-100">Estimated yearly savings (fuel + power)</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
            <div className="text-2xl font-black">~{Math.round(potentialSavingsYearly / 21)} trees</div>
            <div className="text-sm font-semibold text-emerald-100">Equivalent trees planted every year</div>
          </div>
        </div>
      </div>

      {/* Health impact */}
      <div className="bg-sky-50 rounded-3xl border border-sky-200 p-6">
        <div className="flex items-start gap-3">
          <Droplets className="w-6 h-6 text-sky-700 mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <h4 className="font-bold text-sky-950">🏥 Indoor Air Health Impact</h4>
            <p className="text-sm font-medium text-sky-900 mt-1">{healthRiskReduction}</p>
            <p className="text-xs font-semibold text-sky-800 mt-2">
              Current indoor rating: <strong style={{ color: aqiCat.color }}>{aqiCat.label} (AQI {indoorAQI})</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Benchmark comparison with accessible progressbars */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <h4 className="font-bold text-slate-900 mb-4">🌏 How You Compare</h4>
        <div className="space-y-4">
          {[
            { label: 'Your Footprint', value: footprint.total, max: 20, color: '#10b981' },
            { label: 'Indian National Average', value: 5.2, max: 20, color: '#3b82f6' },
            { label: 'Global Average', value: 12.6, max: 20, color: '#f59e0b' },
            { label: '2030 Sustainable Target', value: 3.0, max: 20, color: '#059669' },
          ].map((item) => {
            const pct = Math.min((item.value / item.max) * 100, 100);
            return (
              <div key={item.label}>
                <div className="flex justify-between text-xs mb-1.5 font-bold">
                  <span className="text-slate-700">{item.label}</span>
                  <span className="text-slate-900">{item.value.toFixed(1)} kg CO₂/day</span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={Math.round(item.value)}
                  aria-valuemin="0"
                  aria-valuemax={item.max}
                  aria-label={`${item.label}: ${item.value.toFixed(1)} kg CO2 per day`}
                  className="h-2.5 bg-slate-100 rounded-full overflow-hidden"
                >
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ width: `${pct}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
});
