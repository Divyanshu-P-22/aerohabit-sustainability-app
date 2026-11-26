import { getAQICategory } from '../utils/calculations';
import { INDOOR_AQ_FACTORS, getSeasonLabel } from '../data/constants';
import { Wind, AlertTriangle, CheckCircle, ThermometerSun, Droplets } from 'lucide-react';

function FactorImpactBar({ label, value, maxValue, color, icon }) {
  const pct = maxValue > 0 ? Math.min((Math.abs(value) / maxValue) * 100, 100) : 0;
  const isPositive = value <= 0;

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm w-6 text-center">{icon}</span>
      <div className="flex-1">
        <div className="flex justify-between text-xs mb-1">
          <span className="font-medium text-slate-600">{label}</span>
          <span className={isPositive ? 'text-emerald-600' : 'text-rose-500'}>
            {isPositive ? '−' : '+'}{Math.abs(value)} AQI points
          </span>
        </div>
        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${pct}%`, backgroundColor: color }}
          />
        </div>
      </div>
    </div>
  );
}

export default function AirQualityPanel({ profile, indoorAQI, outdoorAQI, season }) {
  const indoorCat = getAQICategory(indoorAQI);
  const outdoorCat = getAQICategory(outdoorAQI);

  // Calculate individual factor contributions
  const cooking = INDOOR_AQ_FACTORS.cooking_method[profile.indoorFactors.cookingMethod];
  const ventilation = INDOOR_AQ_FACTORS.ventilation[profile.indoorFactors.ventilation];
  const plants = INDOOR_AQ_FACTORS.indoor_plants[profile.indoorFactors.indoorPlants];
  const cleaning = INDOOR_AQ_FACTORS.cleaning_products[profile.indoorFactors.cleaningProducts];
  const smoking = INDOOR_AQ_FACTORS.smoking[profile.indoorFactors.smoking];
  const incense = INDOOR_AQ_FACTORS.incense[profile.indoorFactors.incense];

  const tips = [];
  if (indoorAQI > 150) {
    tips.push({ icon: '🚨', text: 'Your indoor air quality is in the unhealthy range. Take immediate steps to improve ventilation and reduce pollutant sources.' });
  }
  if (cooking?.impact > 20) {
    tips.push({ icon: '🍳', text: `Your cooking setup adds ~${cooking.impact} AQI points. Installing a kitchen chimney or switching to induction can reduce this by 65-90%.` });
  }
  if (ventilation?.multiplier > 1) {
    tips.push({ icon: '🪟', text: 'Poor ventilation amplifies all indoor pollutants. Open opposite windows for 30 minutes in the morning and evening to create cross-ventilation.' });
  }
  if (smoking?.impact > 0) {
    tips.push({ icon: '🚭', text: `Indoor smoking adds ${smoking.impact} AQI points. Even balcony smoking drifts in. This is the single biggest indoor pollutant source.` });
  }
  if (incense?.impact > 15) {
    tips.push({ icon: '🕯️', text: 'Daily agarbatti/dhoop adds significant particulate matter. Consider natural essential oils or limiting incense to well-ventilated areas.' });
  }
  if (plants?.reduction === 0) {
    tips.push({ icon: '🌿', text: 'No indoor plants! Adding 5-8 air-purifying plants (Snake Plant, Money Plant, Areca Palm) can reduce indoor pollutants by 12-20 AQI points.' });
  }

  if (season === 'winter' && outdoorAQI > 150) {
    tips.push({ icon: '❄️', text: `Winter in ${profile.city?.name} means elevated outdoor AQI (${outdoorAQI}). Keep windows closed during peak traffic hours (8-10 AM, 5-8 PM) and use air purifier if available.` });
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
        <Wind className="w-6 h-6 text-sky-500" />
        Indoor Air Quality Analysis
      </h2>

      {/* Comparison cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border p-5" style={{ borderColor: outdoorCat.color + '40', backgroundColor: outdoorCat.bgColor }}>
          <div className="flex items-center gap-2 mb-2">
            <ThermometerSun className="w-5 h-5" style={{ color: outdoorCat.color }} />
            <h3 className="font-semibold text-sm" style={{ color: outdoorCat.color }}>Outdoor AQI — {profile.city?.name}</h3>
          </div>
          <div className="text-4xl font-black mb-1" style={{ color: outdoorCat.color }}>{outdoorAQI}</div>
          <div className="text-sm font-medium" style={{ color: outdoorCat.color }}>{outdoorCat.label}</div>
          <p className="text-xs text-slate-500 mt-2">{outdoorCat.advice}</p>
          <div className="text-xs text-slate-400 mt-2">Season: {getSeasonLabel(season)}</div>
        </div>

        <div className="rounded-2xl border p-5" style={{ borderColor: indoorCat.color + '40', backgroundColor: indoorCat.bgColor }}>
          <div className="flex items-center gap-2 mb-2">
            <Droplets className="w-5 h-5" style={{ color: indoorCat.color }} />
            <h3 className="font-semibold text-sm" style={{ color: indoorCat.color }}>Indoor AQI — Your Home</h3>
          </div>
          <div className="text-4xl font-black mb-1" style={{ color: indoorCat.color }}>{indoorAQI}</div>
          <div className="text-sm font-medium" style={{ color: indoorCat.color }}>{indoorCat.label}</div>
          <p className="text-xs text-slate-500 mt-2">{indoorCat.advice}</p>
          <div className="text-xs text-slate-400 mt-2">
            {indoorAQI < outdoorAQI
              ? `✅ ${Math.round(((outdoorAQI - indoorAQI) / outdoorAQI) * 100)}% better than outdoor`
              : `⚠️ ${Math.round(((indoorAQI - outdoorAQI) / outdoorAQI) * 100)}% worse than outdoor`
            }
          </div>
        </div>
      </div>

      {/* Factor breakdown */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-800 mb-5">🔍 What's Affecting Your Indoor Air</h3>
        <div className="space-y-4">
          <FactorImpactBar
            label={`Cooking: ${cooking?.label || 'N/A'}`}
            value={cooking?.impact || 0}
            maxValue={80}
            color="#f97316"
            icon="🍳"
          />
          <FactorImpactBar
            label={`Ventilation: ${ventilation?.label || 'N/A'}`}
            value={ventilation?.multiplier > 1 ? Math.round((ventilation.multiplier - 1) * outdoorAQI * 0.65) : -Math.round((1 - ventilation.multiplier) * outdoorAQI * 0.65)}
            maxValue={80}
            color={ventilation?.multiplier > 1 ? '#ef4444' : '#10b981'}
            icon="🪟"
          />
          <FactorImpactBar
            label={`Indoor Plants: ${plants?.label || 'N/A'}`}
            value={-(plants?.reduction || 0)}
            maxValue={25}
            color="#10b981"
            icon="🌿"
          />
          <FactorImpactBar
            label={`Cleaning: ${cleaning?.label || 'N/A'}`}
            value={cleaning?.impact || 0}
            maxValue={20}
            color="#8b5cf6"
            icon="🧹"
          />
          {smoking?.impact > 0 && (
            <FactorImpactBar
              label={`Smoking: ${smoking.label}`}
              value={smoking.impact}
              maxValue={60}
              color="#ef4444"
              icon="🚬"
            />
          )}
          {incense?.impact > 0 && (
            <FactorImpactBar
              label={`Incense: ${incense.label}`}
              value={incense.impact}
              maxValue={30}
              color="#d97706"
              icon="🕯️"
            />
          )}
        </div>
      </div>

      {/* Tips */}
      {tips.length > 0 && (
        <div className="bg-amber-50 rounded-2xl border border-amber-200 p-6">
          <h3 className="text-lg font-bold text-amber-800 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Personalized Air Quality Tips
          </h3>
          <div className="space-y-3">
            {tips.map((tip, i) => (
              <div key={i} className="flex gap-3 items-start">
                <span className="text-lg">{tip.icon}</span>
                <p className="text-sm text-amber-900">{tip.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
