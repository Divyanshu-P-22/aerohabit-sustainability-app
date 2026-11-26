# 🌿 AeroHabit – Location- & Lifestyle-Aware Sustainability & Air Quality Advisor

Built for **PromptWars: Virtual – Challenge 6** (Hack2skill) using **Google Antigravity**.

AeroHabit helps users across Indian cities understand their daily carbon footprint and indoor air quality (IAQ), and provides practical, localized low-emission routines, indoor air quality hacks, and sustainable lifestyle swaps with quantified environmental and financial impact.

---

## ✨ Key Features

1. **5-Step Lifestyle & Location Profiler (`UserProfileForm.jsx`)**
   - **City & Climate Context:** 20 major Indian cities (Delhi, Mumbai, Bangalore, Chennai, Kolkata, Hyderabad, Pune, Jaipur, Lucknow, Kochi, etc.) with baseline AQI and seasonal multipliers (Winter, Summer, Monsoon, Post-Monsoon).
   - **Transport:** 12 transport modes (Petrol/Diesel/CNG/EV cars, Motorcycle, Auto, Bus, Metro, Train, Cycle, Walk, E-Scooter) with daily commute distance slider.
   - **Diet & Food:** 6 dietary profiles from heavy non-veg to vegan with daily CO₂e factors.
   - **Home Energy & Appliances:** Regional electricity grid intensity (Coal-heavy North/East, Mixed National, Renewable-heavy South/West, Rooftop Solar) plus granular appliance hours (AC, fan, fridge, geyser, etc.) and cooking fuel.
   - **Indoor Air Setup:** Cooking ventilation (LPG with/without chimney, induction, biomass), cross-ventilation quality, indoor plants, cleaning products, smoking, and incense/agarbatti usage.

2. **Sustainability Dashboard (`Dashboard.jsx`)**
   - Overall Sustainability Score (0–100) and Grade (`A+` to `F`).
   - Daily & Yearly Carbon Footprint (`kg CO₂/day` and `kg CO₂/year`) compared against the Indian per-capita average (`5.2 kg CO₂/day`).
   - Side-by-side animated SVG **Outdoor AQI** vs **Indoor AQI** gauges.
   - Visual emissions breakdown across Transport, Diet, Home Energy, and Cooking Fuel.

3. **Indoor Air Quality Analysis (`AirQualityPanel.jsx`)**
   - Breaks down exactly how many AQI points each indoor habit adds or removes.
   - Generates tailored, actionable IAQ tips (cross-ventilation timing, kitchen exhaust, incense alternatives, winter smog precautions).

4. **Low-Emission Daily Routine (`DailyRoutine.jsx`)**
   - Season-aware Morning, Afternoon, and Evening/Night schedule tailored to the user's commute and appliances.

5. **Personalized Recommendations (`Recommendations.jsx`) & Sustainable Swaps (`SustainableAlternatives.jsx`)**
   - Ranked recommendations with CO₂ savings, effort level (`Easy` / `Medium` / `High`), and estimated monthly ₹ savings.
   - Interactive category tabs for Transport, Food, Energy, and Waste swaps tailored to Indian households.

6. **NASA-Inspired Indoor Plant Advisor (`PlantAdvisor.jsx`)**
   - Recommends how many plants your home needs based on your indoor AQI, along with 10 common Indian air-purifying plants (Snake Plant, Money Plant, Areca Palm, Peace Lily, Tulsi, etc.), pollutants filtered, care instructions, and room-by-room placement tips.

7. **Impact Explainer (`ImpactExplainer.jsx`)**
   - Translates emissions into tangible equivalents: mature trees needed per year, petrol car km equivalent, and LED bulb hours.
   - Simulates a realistic 30% reduction scenario showing annual CO₂ saved, ₹ saved, and tree equivalents, plus a comparison against Indian, Global, and 2030 Sustainable Targets.

- **Live Demo Link:** [https://divyanshu-p-22.github.io/aerohabit-sustainability-app/](https://divyanshu-p-22.github.io/aerohabit-sustainability-app/)
- **GitHub Repository:** [https://github.com/Divyanshu-P-22/aerohabit-sustainability-app](https://github.com/Divyanshu-P-22/aerohabit-sustainability-app)

---

## 🛠️ Tech Stack

- **Framework:** React 19 + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **AI / Agentic Workflow:** Built with Google Antigravity

---

## 🚀 Getting Started Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 🌐 Deploying for Your Hack2skill Live Demo Link

1. **Vercel (Fastest):**
   - Push this folder to a GitHub repository.
   - Go to [vercel.com](https://vercel.com) → **Add New Project** → Import your repo.
   - Framework Preset: **Vite** (Build Command: `npm run build`, Output Directory: `dist`).
   - Click **Deploy** and copy your live URL!

2. **Netlify Drop:**
   - Run `npm run build`.
   - Drag and drop the generated `dist/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

---

## 📝 Challenge Deliverables Included

- `BLOG_POST.md` — Technical blog article ready for Dev.to / Hashnode / Medium.
- `LINKEDIN_POST.md` — Build-in-Public LinkedIn post draft.
