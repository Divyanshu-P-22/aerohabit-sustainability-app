import { useState, useMemo, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import UserProfileForm from './components/UserProfileForm';
import Dashboard from './components/Dashboard';
import DailyRoutine from './components/DailyRoutine';
import Recommendations from './components/Recommendations';
import AirQualityPanel from './components/AirQualityPanel';
import PlantAdvisor from './components/PlantAdvisor';
import SustainableAlternatives from './components/SustainableAlternatives';
import ImpactExplainer from './components/ImpactExplainer';
import Footer from './components/Footer';
import {
  calculateTotalFootprint,
  calculateIndoorAQI,
  getSeasonalAQI,
  generateRecommendations,
  calculateSustainabilityScore,
  generateDailyRoutine,
} from './utils/calculations';
import { getCurrentSeason } from './data/constants';

const DEFAULT_PROFILE = {
  city: null,
  transportMode: 'car_petrol',
  dailyKm: 15,
  dietType: 'moderate_non_veg',
  gridType: 'mixed_grid',
  cookingFuel: 'lpg',
  applianceUsage: {
    ac_1_5ton: 6,
    fan: 10,
    fridge: 24,
    tv: 3,
    laptop: 8,
    led_light: 5,
    geyser: 0.5,
    washing_machine: 0.5,
  },
  indoorFactors: {
    cookingMethod: 'lpg_with_chimney',
    ventilation: 'moderate',
    indoorPlants: 'few',
    cleaningProducts: 'mixed',
    smoking: 'none',
    incense: 'occasional',
  },
};

export default function App() {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [showDashboard, setShowDashboard] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');

  const season = useMemo(() => getCurrentSeason(), []);

  const outdoorAQI = useMemo(() => {
    if (!profile.city) return 100;
    return getSeasonalAQI(profile.city.baseAQI);
  }, [profile.city]);

  const footprint = useMemo(() => calculateTotalFootprint(profile), [profile]);

  const indoorAQI = useMemo(
    () => calculateIndoorAQI(outdoorAQI, profile.indoorFactors),
    [outdoorAQI, profile.indoorFactors]
  );

  const recommendations = useMemo(
    () => generateRecommendations(profile, footprint, indoorAQI),
    [profile, footprint, indoorAQI]
  );

  const sustainabilityScore = useMemo(
    () => calculateSustainabilityScore(footprint, indoorAQI),
    [footprint, indoorAQI]
  );

  const dailyRoutine = useMemo(
    () => generateDailyRoutine(profile, season),
    [profile, season]
  );

  const handleProfileSubmit = useCallback((newProfile) => {
    setProfile(newProfile);
    setShowDashboard(true);
    setActiveSection('dashboard');
    // Scroll to dashboard
    setTimeout(() => {
      document.getElementById('dashboard-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  const handleEditProfile = useCallback(() => {
    setShowDashboard(false);
    setTimeout(() => {
      document.getElementById('profile-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onEditProfile={showDashboard ? handleEditProfile : null} />

      {!showDashboard && (
        <>
          <Hero />
          <section id="profile-section" className="py-12 px-4">
            <div className="max-w-4xl mx-auto">
              <UserProfileForm
                initialProfile={profile}
                onSubmit={handleProfileSubmit}
              />
            </div>
          </section>
        </>
      )}

      {showDashboard && (
        <main id="dashboard-section" className="flex-1">
          {/* Section Navigation */}
          <nav className="sticky top-16 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 flex gap-1 overflow-x-auto py-2">
              {[
                { id: 'dashboard', label: '📊 Dashboard' },
                { id: 'air-quality', label: '🌬️ Air Quality' },
                { id: 'routine', label: '📅 Daily Routine' },
                { id: 'recommendations', label: '💡 Recommendations' },
                { id: 'alternatives', label: '♻️ Alternatives' },
                { id: 'plants', label: '🌿 Plant Advisor' },
                { id: 'impact', label: '📈 Impact Explainer' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveSection(tab.id);
                    document.getElementById(`section-${tab.id}`)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    activeSection === tab.id
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </nav>

          <div className="max-w-7xl mx-auto px-4 py-8 space-y-16">
            <section id="section-dashboard">
              <Dashboard
                profile={profile}
                footprint={footprint}
                indoorAQI={indoorAQI}
                outdoorAQI={outdoorAQI}
                sustainabilityScore={sustainabilityScore}
                season={season}
              />
            </section>

            <section id="section-air-quality">
              <AirQualityPanel
                profile={profile}
                indoorAQI={indoorAQI}
                outdoorAQI={outdoorAQI}
                season={season}
              />
            </section>

            <section id="section-routine">
              <DailyRoutine routine={dailyRoutine} season={season} />
            </section>

            <section id="section-recommendations">
              <Recommendations recommendations={recommendations} />
            </section>

            <section id="section-alternatives">
              <SustainableAlternatives />
            </section>

            <section id="section-plants">
              <PlantAdvisor indoorAQI={indoorAQI} />
            </section>

            <section id="section-impact">
              <ImpactExplainer footprint={footprint} indoorAQI={indoorAQI} />
            </section>
          </div>
        </main>
      )}

      <Footer />
    </div>
  );
}
