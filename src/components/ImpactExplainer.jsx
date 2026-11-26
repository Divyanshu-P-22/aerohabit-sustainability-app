import { TrendingUp, TreePine, Car, Zap, Droplets, IndianRupee } from 'lucide-react';
import { getAQICategory } from '../utils/calculations';

export default function ImpactExplainer({ footprint, indoorAQI }) {
  // Real-world equivalents
  const treesNeeded = Math.round(footprint.yearly / 21); // 1 mature tree absorbs ~21 kg CO2/year
  const carKmEquivalent = Math.round(footprint.yearly / 0.192);
  const bulbsHours = Math.round((footprint.yearly / 0.70) * 100); // 10W LED bulb hours
  const potentialSavingsYearly = Math.round(footprint.yearly * 0.30); // 30% realistic reduction
  const estimatedMoneySaved = Math.round(potentialSavingsYearly * 12); // ~₹12/kg CO2 saved via fuel/energy

  const aqiCat = getAQICategory(indoorAQI);
  const healthRiskReduction = indoorAQI > 100
    ? `Reducing your indoor AQI from ${indoorAQI} to under 80 cuts particulate exposure by ${Math.round(((indoorAQI - 80) / indoorAQI) * 100)}%`
    : `Your indoor AQI of ${indoorAQI} is in a healthy range — maintain it with regular ventilation and plants`;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-emerald-500" />
          What Your Choices Mean
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Translating your daily numbers into tangible environmental & financial impact
        </p>
      </div>

      {/* Real-world equivalents */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-5 text-center">
          <TreePine className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
          <div className="text-3xl font-black text-emerald-700">{treesNeeded}</div>
          <div className="text-sm font-semibold text-emerald-800">Trees Needed/Year</div>
          <p className="text-xs text-emerald-600 mt-1">
            To offset your {footprint.yearly} kg CO₂ annual footprint (1 tree ≈ 21 kg CO₂/yr)
          </p>
        </div>

        <div className="bg-rose-50 rounded-2xl border border-rose-200 p-5 text-center">
          <Car className="w-8 h-8 text-rose-600 mx-auto mb-2" />
          <div className="text-3xl font-black text-rose-700">{carKmEquivalent.toLocaleString()}</div>
          <div className="text-sm font-semibold text-rose-800">km in Petrol Car</div>
          <p className="text-xs text-rose-600 mt-1">
            Your annual emissions equal driving {carKmEquivalent.toLocaleString()} km
          </p>
        </div>

        <div className="bg-amber-50 rounded-2xl border border-amber-200 p-5 text-center">
          <Zap className="w-8 h-8 text-amber-600 mx-auto mb-2" />
          <div className="text-3xl font-black text-amber-700">{(bulbsHours / 1000).toFixed(0)}k</div>
          <div className="text-sm font-semibold text-amber-800">LED Bulb Hours</div>
          <p className="text-xs text-amber-600 mt-1">
            Energy equivalent of running a 10W LED bulb for {bulbsHours.toLocaleString()} hours
          </p>
        </div>
      </div>

      {/* What if you reduce by 30%? */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 text-white shadow-lg">
        <h3 className="text-lg font-bold mb-3">🌟 What Happens If You Adopt Just 3-4 Recommendations?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="text-2xl font-black">−{potentialSavingsYearly} kg</div>
            <div className="text-sm text-emerald-100">CO₂ saved per year (~30%)</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="text-2xl font-black flex items-center gap-1">
              <IndianRupee className="w-5 h-5" />
              {estimatedMoneySaved.toLocaleString()}
            </div>
            <div className="text-sm text-emerald-100">Estimated yearly savings (fuel + power)</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <div className="text-2xl font-black">~{Math.round(potentialSavingsYearly / 21)} trees</div>
            <div className="text-sm text-emerald-100">Equivalent trees planted every year</div>
          </div>
        </div>
      </div>

      {/* Health impact */}
      <div className="bg-sky-50 rounded-2xl border border-sky-200 p-5">
        <div className="flex items-start gap-3">
          <Droplets className="w-6 h-6 text-sky-600 mt-0.5 shrink-0" />
          <div>
            <h3 className="font-bold text-sky-800">🏥 Indoor Air Health Impact</h3>
            <p className="text-sm text-sky-700 mt-1">{healthRiskReduction}</p>
            <p className="text-xs text-sky-600 mt-2">
              Current indoor rating: <strong style={{ color: aqiCat.color }}>{aqiCat.label} (AQI {indoorAQI})</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Context comparison */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-4">🌏 How You Compare</h3>
        <div className="space-y-3">
          {[
            { label: 'Your Footprint', value: footprint.total, max: 20, color: '#10b981' },
            { label: 'Indian Average', value: 5.2, max: 20, color: '#3b82f6' },
            { label: 'Global Average', value: 12.6, max: 20, color: '#f59e0b' },
            { label: 'Sustainable Target (2030)', value: 3.0, max: 20, color: '#059669' },
          ].map(item => (
            <div key={item.label}>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium text-slate-600">{item.label}</span>
                <span className="font-bold text-slate-700">{item.value.toFixed(1)} kg CO₂/day</span>
              </div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{ width: `${Math.min((item.value / item.max) * 100, 100)}%`, backgroundColor: item.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
