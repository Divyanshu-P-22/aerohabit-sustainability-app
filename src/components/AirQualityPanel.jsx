import React, { memo } from 'react';
import { getAQICategory } from '../utils/calculations';
import { INDOOR_AQ_FACTORS, getSeasonLabel } from '../data/constants';
import { Wind, AlertTriangle, ThermometerSun, Droplets } from 'lucide-react';

const FactorImpactBar = memo(function FactorImpactBar({ label, value, maxValue, color, icon }) {
  const pct = maxValue > 0 ? Math.min((Math.abs(value) / maxValue) * 100, 100) : 0;
  const isPositive = value <= 0;

  return (
    <div className="flex items-center gap-3">
      <span className="text-base w-6 text-center" role="img" aria-label={label}>
        {icon}
      </span>
      <div className="flex-1">
        <div className="flex justify-between text-xs mb-1">
          <span className="font-bold text-slate-800">{label}</span>
          <span className={`font-semibold ${isPositive ? 'text-emerald-700' : 'text-rose-600'}`}>
            {isPositive ? '−' : '+'}{Math.abs(value)} AQI points
          </span>
        </div>
        <div
          role="meter"
          aria-valuenow={value}
          aria-valuemin={-maxValue}
          aria-valuemax={maxValue}
          aria-label={`${label}: ${value} AQI points`}
          className="h-2 bg-slate-100 rounded-full overflow-hidden"
        >
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${pct}%`, backgroundColor: color }}
          />
        </div>
      </div>
    </div>
  );
});

export default function AirQualityPanel({ profile, indoorAQI, outdoorAQI, season }) {
  const indoorCat = getAQICategory(indoorAQI);
  const outdoorCat = getAQICategory(outdoorAQI);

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
    tips.push({ icon: '🪟', text: 'Poor ventilation amplifies all indoor pollutants. Open opposite windows for 30 minutes during afternoon hours to create safe cross-ventilation.' });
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
      <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
        <Wind className="w-6 h-6 text-sky-600" aria-hidden="true" />
        Indoor Air Quality Analysis
      </h3>

      {/* Comparison cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          role="region"
          aria-label={`Outdoor AQI for ${profile.city?.name}: ${outdoorAQI}, ${outdoorCat.label}`}
          className="rounded-3xl border p-6 shadow-sm"
          style={{ borderColor: outdoorCat.color + '40', backgroundColor: outdoorCat.bgColor }}
        >
          <div className="flex items-center gap-2 mb-2">
            <ThermometerSun className="w-5 h-5" style={{ color: outdoorCat.color }} aria-hidden="true" />
            <h4 className="font-bold text-sm" style={{ color: outdoorCat.color }}>
              Outdoor AQI — {profile.city?.name}
            </h4>
          </div>
          <div className="text-4xl font-black mb-1" style={{ color: outdoorCat.color }}>
            {outdoorAQI}
          </div>
          <div className="text-sm font-bold" style={{ color: outdoorCat.color }}>
            {outdoorCat.label}
          </div>
          <p className="text-xs font-medium text-slate-700 mt-2">{outdoorCat.advice}</p>
          <div className="text-xs font-semibold text-slate-600 mt-2">Season: {getSeasonLabel(season)}</div>
        </div>

        <div
          role="region"
          aria-label={`Indoor AQI for your home: ${indoorAQI}, ${indoorCat.label}`}
          className="rounded-3xl border p-6 shadow-sm"
          style={{ borderColor: indoorCat.color + '40', backgroundColor: indoorCat.bgColor }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Droplets className="w-5 h-5" style={{ color: indoorCat.color }} aria-hidden="true" />
            <h4 className="font-bold text-sm" style={{ color: indoorCat.color }}>
              Indoor AQI — Your Home
            </h4>
          </div>
          <div className="text-4xl font-black mb-1" style={{ color: indoorCat.color }}>
            {indoorAQI}
          </div>
          <div className="text-sm font-bold" style={{ color: indoorCat.color }}>
            {indoorCat.label}
          </div>
          <p className="text-xs font-medium text-slate-700 mt-2">{indoorCat.advice}</p>
          <div className="text-xs font-semibold text-slate-700 mt-2">
            {indoorAQI < outdoorAQI
              ? `✅ ${Math.round(((outdoorAQI - indoorAQI) / outdoorAQI) * 100)}% better than outdoor`
              : `⚠️ ${Math.round(((indoorAQI - outdoorAQI) / outdoorAQI) * 100)}% worse than outdoor`
            }
          </div>
        </div>
      </div>

      {/* Factor breakdown */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm">
        <h4 className="text-lg font-bold text-slate-900 mb-5">🔍 What's Affecting Your Indoor Air</h4>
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
        <div
          role="region"
          aria-label="Personalized air quality tips"
          className="bg-amber-50 rounded-3xl border border-amber-200 p-6 md:p-8"
        >
          <h4 className="text-lg font-bold text-amber-900 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-700" aria-hidden="true" />
            Personalized Air Quality Tips
          </h4>
          <div className="space-y-3">
            {tips.map((tip, i) => (
              <div key={i} className="flex gap-3 items-start">
                <span className="text-lg" role="img" aria-hidden="true">{tip.icon}</span>
                <p className="text-sm font-medium text-amber-950">{tip.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
