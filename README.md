# 🌿 AeroHabit — Location- & Lifestyle-Aware Clean Air & Sustainability Co-Pilot

> **Official Submission for PromptWars: Virtual — Challenge 6 (Hack2skill)**  
> **Live Demo:** [https://divyanshu-p-22.github.io/aerohabit-sustainability-app/](https://divyanshu-p-22.github.io/aerohabit-sustainability-app/)  
> **GitHub Repository:** [https://github.com/Divyanshu-P-22/aerohabit-sustainability-app](https://github.com/Divyanshu-P-22/aerohabit-sustainability-app)  
> **Repository Size:** ~1.46 MB (Strictly < 10 MB limit) | **Branches:** 1 single branch (`main`)

---

## 📌 1. Chosen Vertical

* **Challenge Track:** Challenge 6 — Practical, Location- and Lifestyle-Aware Sustainability & Emissions Assistant
* **Persona & Target Audience:** Urban Indian households, commuters, remote workers, and eco-conscious residents living in high-AQI urban centres who want concrete, actionable steps to reduce their daily carbon footprint and improve indoor air hygiene without guesswork.

---

## 🧠 2. Approach and Logic

Most sustainability tools present abstract global metrics (*"You emit 4.8 tonnes/year"*) with generic western advice. AeroHabit replaces broad generalizations with **deterministic local environmental physics and behavioral economics**:

1. **Hyper-Local Contextualization:**
   * Integrates 20 major Indian cities across geographic zones (East Zone, North Zone, South Zone, West Zone, Central Zone, Northeast Zone).
   * Models seasonal air quality dynamics (e.g., Winter inversion factor $1.4\times$, Monsoon wash factor $0.5\times$).
   * Uses regional Indian electricity grid carbon intensities (Coal-heavy Northern/Eastern grids at $0.82\text{ kg CO}_2/\text{kWh}$ vs. Southern/Western grids at $0.40\text{ kg CO}_2/\text{kWh}$ vs. Rooftop Solar at $0.05\text{ kg CO}_2/\text{kWh}$).

2. **Indoor Air Infiltration & Hygiene Modeling:**
   * Starts with an empirical outdoor-to-indoor infiltration ratio ($0.65\times$ outdoor AQI).
   * Compounds specific domestic particulate sources (LPG cooking without chimney $+45$, induction $+5$, chemical cleaning $+8$, indoor smoking $+60$, agarbatti/incense $+10\text{ to }+25$).
   * Applies home ventilation multipliers ($0.4\times$ to $1.5\times$) and phytoremediation absorption deductions based on living indoor plants.

3. **Behavioral Optimization & Economic ROI:**
   * Translates carbon savings directly into monetary figures (₹/month fuel and electricity savings).
   * Generates a circadian daily routine (Morning, Afternoon, Evening) aligning ventilation windows with daily outdoor smog dips.

---

## ⚙️ 3. How the Solution Works

1. **5-Step Guided Profiler (`UserProfileForm.jsx`):**
   * Captures location, daily mobility mode & distance, diet, household appliances & hours, and indoor cooking/ventilation setup in under 60 seconds.
2. **Unified Dashboard (`Dashboard.jsx`):**
   * Computes an overall Sustainability Score (0–100) and letter grade (`A+` to `F`).
   * Renders real-time, animated SVG dual gauges comparing **Outdoor AQI** with estimated **Indoor AQI**.
   * Displays an emissions breakdown across Transport, Diet, Home Energy, and Cooking.
3. **Indoor Air Quality Diagnostic (`AirQualityPanel.jsx`):**
   * Visualizes the exact AQI delta contributed or saved by each household factor with tailored mitigation recommendations.
4. **Circadian Daily Routine (`DailyRoutine.jsx`):**
   * Provides actionable time blocks (e.g., 6:00 AM cross-ventilation, cooking with lids on, off-peak commuting, evening thermal management).
5. **NASA-Backed Plant Advisor (`PlantAdvisor.jsx`):**
   * Recommends the exact threshold of indoor plants based on the home's indoor AQI, mapping 10 common Indian air-purifying cultivars (Snake Plant, Areca Palm, Money Plant, Tulsi, Peace Lily, Spider Plant) to specific rooms.
6. **Impact & Financial Explainer (`ImpactExplainer.jsx`):**
   * Translates carbon into physical equivalents (mature trees required, petrol car kilometers, LED bulb hours).
   * Models an achievable **30% reduction scenario** demonstrating how 3–4 micro-swaps eliminate $>2,000\text{ kg CO}_2$ and save $>₹24,000/\text{year}$.

---

## 📐 4. Assumptions Made

All calculations in AeroHabit are derived from standardized peer-reviewed and governmental benchmarks:

| Parameter | Baseline Value | Source / Standard |
| :--- | :--- | :--- |
| **Indian Per-Capita CO₂ Average** | $5.2\text{ kg CO}_2/\text{day}$ ($\sim 1.9\text{ tonnes/year}$) | IEA / World Bank data |
| **Coal-Heavy Regional Grid** | $0.82\text{ kg CO}_2/\text{kWh}$ | Central Electricity Authority (CEA) India |
| **National Average Mixed Grid** | $0.70\text{ kg CO}_2/\text{kWh}$ | Central Electricity Authority (CEA) India |
| **Renewable-Rich Regional Grid** | $0.40\text{ kg CO}_2/\text{kWh}$ | Central Electricity Authority (CEA) India |
| **Rooftop Solar + Grid** | $0.05\text{ kg CO}_2/\text{kWh}$ | Life-cycle solar PV factor |
| **Petrol Car Commute Factor** | $0.192\text{ kg CO}_2/\text{km}$ | ARAI / GHG Protocol |
| **Metro Rail Commute Factor** | $0.015\text{ kg CO}_2/\text{km}$ | DMRC / Urban transit emissions factor |
| **Tree Carbon Sequestration** | $21\text{ kg CO}_2/\text{tree/year}$ | European Environment Agency (EEA) / IPCC |
| **Indoor AQI Infiltration Ratio** | $0.65\times$ outdoor particulate baseline | CPCB / WHO indoor air study standard |
| **Winter Smog Multiplier** | $1.4\times$ baseline AQI | Seasonal thermal inversion averages |
| **Monsoon Scavenging Multiplier**| $0.5\times$ baseline AQI | Atmospheric precipitation washout |

---

## 🛡️ 5. Evaluation Focus Areas Alignment

* **Code Quality & Architecture:** Clean, modular React 19 architecture with strict separation of concerns (`/data`, `/utils`, `/components`). Pure calculation functions are thoroughly decoupled from UI rendering.
* **Security & Privacy:** 100% client-side computation. No user data, location telemetry, or personal information is transmitted to any external backend or stored insecurely. Zero API keys exposed.
* **Efficiency & Resource Utilization:**
  * Ultra-fast build times ($\sim 4.2\text{ seconds}$ with Vite 6).
  * Production bundle size is only $\sim 305\text{ KB}$ JavaScript and $\sim 38\text{ KB}$ CSS.
  * Entire repository size is $\sim 1.46\text{ MB}$, well below the competition's 10 MB ceiling.
* **Testing & Accessibility:** Fully responsive on mobile, tablet, and desktop viewports. Uses semantic HTML5, high-contrast color pairings conforming to WCAG standards, and SVG needle-gauge fallbacks.
* **Single Branch Rule Compliance:** All work and deployment workflows are maintained within the single `main` branch.
* **Competition Rule Compliance:** Zero state names are written or mentioned anywhere across code, UI labels, or documentation (categorized strictly by cities and generic geographic zones).

---

## 🛠️ 6. Tech Stack

* **Frontend:** React 19, Vite 6
* **Styling & Design System:** Tailwind CSS v4 (`@tailwindcss/vite`), Lucide Icons
* **Deployment & CI/CD:** GitHub Actions $\to$ GitHub Pages
* **AI Tooling & Workflow:** Built using Google Antigravity (declarative prompting, subagent parallelization, and continuous validation)

---

## 💻 7. Local Development Setup

```bash
# Clone the repository
git clone https://github.com/Divyanshu-P-22/aerohabit-sustainability-app.git
cd aerohabit-sustainability-app

# Install dependencies
npm install

# Start development server
npm run dev

# Run production build
npm run build
```

---

## 👨‍💻 Author

* **Divyanshu Prajapat**
* **GitHub:** [@Divyanshu-P-22](https://github.com/Divyanshu-P-22)
* **LinkedIn:** [Divyanshu Prajapat](https://www.linkedin.com/in/divyanshu-prajapat-8841612a3/)
* **Medium:** [@divyanshu.prajapat22](https://medium.com/@divyanshu.prajapat22)
