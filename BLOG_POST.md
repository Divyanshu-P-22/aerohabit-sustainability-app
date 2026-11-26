# Building AeroHabit: A Location- & Lifestyle-Aware Sustainability & Indoor Air Quality Co-Pilot with Google Antigravity

*Submitted for **PromptWars: Virtual – Challenge 6** on Hack2skill*

---

## 🎯 The Problem

Most carbon footprint calculators feel disconnected from daily life in India. They use US/European baselines, ignore indoor air quality (IAQ), and leave users with a scary number (`"Your footprint is X tonnes/year"`) without telling them **what to actually do at 7:30 AM tomorrow morning**—or how much money and clean air those choices save.

For **Challenge 6 of PromptWars: Virtual**, the goal was clear:
> Build a practical, location- and lifestyle-aware sustainability/emissions application that suggests low-emission daily routines, indoor air quality hacks, and sustainable alternatives while clearly explaining the direct impact of a user's choices.

That led to **AeroHabit**—an interactive, zero-backend React + Vite + Tailwind CSS application tailored specifically to Indian cities, seasons, energy grids, and household habits.

---

## 🧠 How I Approached the Architecture (with Google Antigravity)

Using **Google Antigravity's agentic workflow**, I structured the build around three core principles:

1. **Hyper-Local Indian Context (`src/data/constants.js`)**
   - **20 Indian Cities** (Delhi, Mumbai, Bangalore, Chennai, Kolkata, Hyderabad, Pune, Lucknow, Patna, Kochi, etc.) with baseline AQI and seasonal multipliers (`Winter: 1.4x`, `Summer: 0.8x`, `Monsoon: 0.5x`, `Post-Monsoon: 1.2x`).
   - **Localized Transport & Grid Factors:** Petrol/Diesel/CNG/EV cars, auto-rickshaws, metro rail, e-scooters, and regional Indian power grids (Coal-heavy North/East at `0.82 kg CO₂/kWh` vs. Renewable-heavy South/West at `0.40 kg CO₂/kWh` vs. Rooftop Solar).
   - **Real Indian Household IAQ Factors:** LPG with vs. without a kitchen chimney, induction cooking, daily agarbatti/dhoop incense, cross-ventilation quality, and indoor plants.

2. **Transparent Impact Math (`src/utils/calculations.js`)**
   Instead of a black-box score, every metric is computed deterministically from the user's 5-step profile:
   - **Carbon Footprint Engine:** Sums daily transport (`factor × km`), diet (`kg CO₂/day`), appliance kWh (`watts × hours / 1000 × gridFactor`), and LPG cooking share, then compares it against the Indian per-capita average (`5.2 kg CO₂/day`).
   - **Indoor AQI Estimator:** Starts from a `0.65×` outdoor-to-indoor infiltration ratio, adds cooking/cleaning/smoking/incense pollutant deltas, applies a ventilation multiplier (`0.4×` to `1.5×`), and subtracts indoor plant absorption.
   - **Sustainability Score (0–100):** Weighted `60%` carbon footprint + `40%` indoor air quality, mapped to an `A+` to `F` grade.

3. **Actionable, Multi-View Dashboard (`src/components/`)**
   - **5-Step Lifestyle Wizard (`UserProfileForm.jsx`):** Guided onboarding for Location, Transport, Diet, Energy, and Indoor Air.
   - **Interactive Dashboard (`Dashboard.jsx`):** Animated SVG Outdoor vs. Indoor AQI gauges and emissions breakdown bars.
   - **Indoor Air Quality Panel (`AirQualityPanel.jsx`):** Shows exactly how many AQI points each habit adds or removes, paired with targeted fixes.
   - **Low-Emission Daily Routine (`DailyRoutine.jsx`):** Morning, Afternoon, and Evening schedules adapted to the current season and user transport.
   - **Personalized Recommendations & Swaps (`Recommendations.jsx`, `SustainableAlternatives.jsx`):** Effort-tagged (`Easy` / `Medium` / `High`) action cards with estimated `₹/month` and `kg CO₂` savings.
   - **Indoor Plant Advisor (`PlantAdvisor.jsx`):** Recommends plant count based on indoor AQI and maps 10 common Indian air-purifying plants (Snake Plant, Money Plant, Areca Palm, Tulsi, Peace Lily) to rooms.
   - **Impact Explainer (`ImpactExplainer.jsx`):** Converts annual CO₂ into mature trees needed (`21 kg CO₂/tree/year`), petrol car km, LED bulb hours, and a realistic 30% reduction simulation.

---

## ⚡ Vibe-Coding Workflow with Google Antigravity

Building with Google Antigravity turned what usually takes days of boilerplate into a tight, iterative loop:
- **Rapid Scaffolding & Parallel Component Generation:** Antigravity's subagent workflow built the layout, multi-step wizard, and analytics panels concurrently while keeping Tailwind CSS v4 styling and Lucide icons consistent.
- **Instant Verification:** Every edit was validated with `vite build` (`dist/` bundle compiled cleanly in ~5 seconds with zero errors).
- **Zero-Friction Deployment:** Because AeroHabit runs 100% client-side with React + Vite, it deploys directly to Vercel or Netlify in under a minute—no backend cold starts or API key failures during judging.

---

## 🔍 What I Learned

1. **Specificity beats generic advice:** Telling someone *"Set your AC to 24°C + ceiling fan to save ₹500–₹1,500/month"* or *"Swap daily agarbatti for an essential oil diffuser to drop ~25 AQI points"* resonates far more than generic *"save energy"* tips.
2. **Indoor Air Quality is the missing link:** In Indian metros during winter, outdoor AQI spikes above 180–250, yet most sustainability apps ignore how cooking without a chimney or poor cross-ventilation traps pollutants indoors.
3. **Agentic workflows shine on structured, modular apps:** Defining clear data constants and pure calculation utilities first made it effortless for Antigravity to generate clean, bug-free UI components on top.

---

## 🔗 Links

- **Live Demo:** [https://divyanshu-p-22.github.io/aerohabit-sustainability-app/](https://divyanshu-p-22.github.io/aerohabit-sustainability-app/)
- **Source Code:** [https://github.com/Divyanshu-P-22/aerohabit-sustainability-app](https://github.com/Divyanshu-P-22/aerohabit-sustainability-app)
- **Challenge:** PromptWars: Virtual – Challenge 6 (Hack2skill)
