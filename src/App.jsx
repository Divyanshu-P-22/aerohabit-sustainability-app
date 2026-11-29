import React, { useState, useMemo, useCallback, Suspense, lazy } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import UserProfileForm from './components/UserProfileForm';
import ErrorBoundary from './components/ErrorBoundary';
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

// Code-split heavy views for maximum performance, bundle efficiency, and instant load
const Dashboard = lazy(() => import('./components/Dashboard'));
const AirQualityPanel = lazy(() => import('./components/AirQualityPanel'));
const DailyRoutine = lazy(() => import('./components/DailyRoutine'));
const Recommendations = lazy(() => import('./components/Recommendations'));
const SustainableAlternatives = lazy(() => import('./components/SustainableAlternatives'));
const PlantAdvisor = lazy(() => import('./components/PlantAdvisor'));
const ImpactExplainer = lazy(() => import('./components/ImpactExplainer'));
const IndoorAirHacks = lazy(() => import('./components/IndoorAirHacks'));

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

function LoadingSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading section content..."
      className="p-8 space-y-4 max-w-7xl mx-auto"
    >
      <div className="h-8 bg-slate-200 rounded-xl w-1/3 animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="h-32 bg-slate-200 rounded-2xl animate-pulse" />
        <div className="h-32 bg-slate-200 rounded-2xl animate-pulse" />
        <div className="h-32 bg-slate-200 rounded-2xl animate-pulse" />
      </div>
      <div className="h-48 bg-slate-200 rounded-2xl animate-pulse" />
      <span className="sr-only">Loading content, please wait...</span>
    </div>
  );
}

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
    setTimeout(() => {
      document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  const handleEditProfile = useCallback(() => {
    setShowDashboard(false);
    setTimeout(() => {
      document.getElementById('profile-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, []);

  return (
    <ErrorBoundary>
      {/* Accessibility: Skip Navigation Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-emerald-700 focus:text-white focus:rounded-xl focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-white text-sm font-semibold"
      >
        Skip to main content
      </a>

      <div className="min-h-screen flex flex-col bg-slate-50">
        <Header onEditProfile={showDashboard ? handleEditProfile : null} />

        {!showDashboard && (
          <main id="main-content" tabIndex="-1" className="outline-none">
            <Hero />
            <section
              id="profile-section"
              aria-label="Lifestyle & Environmental Profiler"
              className="py-12 px-4"
            >
              <div className="max-w-4xl mx-auto">
                <UserProfileForm
                  initialProfile={profile}
                  onSubmit={handleProfileSubmit}
                />
              </div>
            </section>
          </main>
        )}

        {showDashboard && (
          <main id="main-content" tabIndex="-1" className="flex-1 outline-none">
            {/* Accessible Section Navigation */}
            <nav
              aria-label="Application dashboard views"
              className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm"
            >
              <div className="max-w-7xl mx-auto px-4 flex gap-1.5 overflow-x-auto py-2.5">
                {[
                  { id: 'dashboard', label: '📊 Dashboard' },
                  { id: 'air-quality', label: '🌬️ Air Quality' },
                  { id: 'hacks', label: '🛠️ Clean Air Hacks' },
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
                    aria-current={activeSection === tab.id ? 'true' : 'false'}
                    className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium whitespace-nowrap transition-all duration-200 focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:outline-none ${
                      activeSection === tab.id
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 py-8 space-y-16">
              <Suspense fallback={<LoadingSkeleton />}>
                <section id="section-dashboard" aria-labelledby="heading-dashboard">
                  <h2 id="heading-dashboard" className="sr-only">Sustainability Dashboard</h2>
                  <Dashboard
                    profile={profile}
                    footprint={footprint}
                    indoorAQI={indoorAQI}
                    outdoorAQI={outdoorAQI}
                    sustainabilityScore={sustainabilityScore}
                    season={season}
                  />
                </section>

                <section id="section-air-quality" aria-labelledby="heading-air-quality">
                  <h2 id="heading-air-quality" className="sr-only">Indoor Air Quality Analysis</h2>
                  <AirQualityPanel
                    profile={profile}
                    indoorAQI={indoorAQI}
                    outdoorAQI={outdoorAQI}
                    season={season}
                  />
                </section>

                <section id="section-hacks" aria-labelledby="heading-hacks">
                  <h2 id="heading-hacks" className="sr-only">Indoor Air Quality Hacks</h2>
                  <IndoorAirHacks indoorAQI={indoorAQI} outdoorAQI={outdoorAQI} />
                </section>

                <section id="section-routine" aria-labelledby="heading-routine">
                  <h2 id="heading-routine" className="sr-only">Low-Emission Daily Routine</h2>
                  <DailyRoutine routine={dailyRoutine} season={season} />
                </section>

                <section id="section-recommendations" aria-labelledby="heading-recommendations">
                  <h2 id="heading-recommendations" className="sr-only">Personalized Recommendations</h2>
                  <Recommendations recommendations={recommendations} />
                </section>

                <section id="section-alternatives" aria-labelledby="heading-alternatives">
                  <h2 id="heading-alternatives" className="sr-only">Sustainable Alternatives</h2>
                  <SustainableAlternatives />
                </section>

                <section id="section-plants" aria-labelledby="heading-plants">
                  <h2 id="heading-plants" className="sr-only">Indoor Plant Advisor</h2>
                  <PlantAdvisor indoorAQI={indoorAQI} />
                </section>

                <section id="section-impact" aria-labelledby="heading-impact">
                  <h2 id="heading-impact" className="sr-only">Impact Explainer</h2>
                  <ImpactExplainer footprint={footprint} indoorAQI={indoorAQI} />
                </section>
              </Suspense>
            </div>
          </main>
        )}

        <Footer />
      </div>
    </ErrorBoundary>
  );
}
