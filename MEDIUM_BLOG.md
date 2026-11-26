# How I Built AeroHabit: A Location- & Lifestyle-Aware Clean Air & Sustainability Co-Pilot with Google Antigravity

### From high-smog winters to high-ROI green habits: A deep dive into building an interactive carbon footprint and indoor air quality advisor for Indian households using agentic AI workflows.

**Author:** [Divyanshu Prajapat](https://medium.com/@divyanshu.prajapat22)  
**Live Demo:** [https://divyanshu-p-22.github.io/aerohabit-sustainability-app/](https://divyanshu-p-22.github.io/aerohabit-sustainability-app/)  
**GitHub Repository:** [https://github.com/Divyanshu-P-22/aerohabit-sustainability-app](https://github.com/Divyanshu-P-22/aerohabit-sustainability-app)  
**Built for:** PromptWars: Virtual — Challenge 6 (Hack2skill)

---

![AeroHabit Landing Hero](https://raw.githubusercontent.com/Divyanshu-P-22/aerohabit-sustainability-app/main/docs/screenshots/01-hero-landing.png)
*Figure 1: AeroHabit landing page — an AI-powered sustainability and clean air co-pilot built with React 19, Tailwind CSS v4, and Google Antigravity.*

---

## 1. The Missing Piece in Everyday Climate Tech

Every winter across urban India, a familiar pattern repeats itself:
- Weather apps flash deep maroon badges: **AQI 250, 350, 480.**
- Social media fills with photos of heavy smog envelopes over major skylines.
- People shut their windows, turn on ceiling fans, and assume they are protected inside their living rooms.

Meanwhile, conventional carbon footprint calculators do little to help. They present abstract figures—*"You emit 4.8 tonnes of CO₂e per year"*—based on generic North American or European assumptions, and offer vague advice like *"Fly less"* or *"Eat less beef."* They rarely account for the everyday realities of Indian households: daily commute methods, LPG cylinders vs. induction stoves, regional electricity grid mixes, and whether burning daily agarbatti while windows are sealed is quietly trapping hazardous particulates indoors.

When **Challenge 6 of PromptWars: Virtual** was announced, the brief called for a practical, location- and lifestyle-aware sustainability application that suggests low-emission daily routines, indoor air quality hacks, and sustainable alternatives with clear explanations of direct personal impact.

I wanted to build something that answered a concrete question:

> **"Given my specific city, season, commute, and home kitchen setup, what exact routine should I follow tomorrow to breathe cleaner air and cut emissions—and how much money and CO₂ does it actually save?"**

That vision became **AeroHabit**.

---

## 2. System Architecture & Transparent Modeling

Rather than relying on closed-box AI estimations that hallucinate numbers, AeroHabit combines **deterministic environmental physics & emission factor modeling** with an intuitive, responsive frontend.

```mermaid
flowchart TD
    A["User Inputs (5-Step Lifestyle Profile)"] --> B["City, Zone & Seasonal Climate Engine"]
    A --> C["Mobility & Commute Engine"]
    A --> D["Appliance & Regional Grid Engine"]
    A --> E["Indoor Air Quality (IAQ) Infiltration Model"]

    B --> F["Core Calculations (calculations.js)"]
    C --> F
    D --> F
    E --> F

    F --> G["Animated Dual SVG Gauges (Indoor vs Outdoor AQI)"]
    F --> H["Daily Low-Emission Routine (Morning/Afternoon/Night)"]
    F --> I["Targeted Recommendations & High-ROI Swaps"]
    F --> J["NASA-Backed Indoor Plant Advisor"]
    F --> K["Economic & Ecological Impact Explainer"]
```

### The Math Behind the Co-Pilot

1. **Location & Seasonal Dynamics:** Covers 20 major Indian cities across geographic zones (East Zone, North Zone, South Zone, West Zone, Central Zone, Northeast Zone). Outdoor baseline AQIs are dynamically modulated with seasonal inversion coefficients:
   $$\text{AQI}_{\text{effective}} = \text{AQI}_{\text{base}} \times \mu_{\text{season}}$$
   *(e.g., Winter $\mu = 1.4\times$ due to temperature inversions and atmospheric trapping; Monsoon $\mu = 0.5\times$ from precipitation scavenging).*

2. **Indoor Air Infiltration & Source Modeling:**
   Indoor particulate concentration starts with a baseline infiltration ratio ($0.65\times$ outdoor AQI), then dynamically compounds:
   $$\text{AQI}_{\text{indoor}} = \left(0.65 \times \text{AQI}_{\text{outdoor}} + \Delta_{\text{cooking}} + \Delta_{\text{cleaning}} + \Delta_{\text{smoke}} + \Delta_{\text{incense}}\right) \times \nu_{\text{ventilation}} - \Omega_{\text{plants}}$$
   - **Cooking:** LPG without exhaust adds up to $+45$ AQI points; induction drops it to $+5$.
   - **Ventilation Multiplier ($\nu$):** Poor, unventilated rooms amplify trapped particulates by $1.5\times$; cross-ventilated spaces reduce the burden to $0.6\times$.
   - **Phytoremediation ($\Omega$):** NASA Clean Air study absorption deductions based on living plant counts.

3. **Carbon Footprint Summation:**
   $$\text{Daily CO}_2\text{e} = (\text{km} \times f_{\text{transport}}) + E_{\text{diet}} + \left(\sum \frac{\text{Watts} \times \text{Hours}}{1000} \times g_{\text{grid}}\right) + C_{\text{cooking}}$$
   Where $g_{\text{grid}}$ accurately differentiates between regional power grids (e.g., Coal-heavy Northern/Eastern grids at $0.82\text{ kg CO}_2/\text{kWh}$ vs. Renewable-heavy Southern/Western grids at $0.40\text{ kg CO}_2/\text{kWh}$ vs. Rooftop Solar at $0.05\text{ kg CO}_2/\text{kWh}$).

---

## 3. Product Walkthrough: From Profiling to Clean Air

Let’s walk through the actual user experience using a sample profile evaluated in **Kolkata (East Zone)** during the **Winter** season.

### Step 1: The Unified Sustainability Dashboard

Upon completing the 5-step onboarding wizard, users land on their personalized dashboard:

![Sustainability Dashboard](https://raw.githubusercontent.com/Divyanshu-P-22/aerohabit-sustainability-app/main/docs/screenshots/02-sustainability-dashboard.png)
*Figure 2: The Sustainability Dashboard displaying an overall Grade 'F' (Score 19/100), 18.5 kg CO₂/day carbon footprint (+255% vs. national average), and side-by-side animated SVG AQI gauges.*

In this sample run:
- **Daily Footprint:** $18.5\text{ kg CO}_2/\text{day}$ ($6,737\text{ kg CO}_2/\text{year}$), which is **$+255\%$ above the Indian average** of $5.2\text{ kg/day}$.
- **Outdoor AQI:** Evaluates to **196 (Unhealthy)** during winter conditions.
- **Estimated Indoor AQI:** Registers at **155 (Unhealthy)**, highlighting that staying indoors without intentional air hygiene still leaves family members exposed to hazardous air.

---

### Step 2: Uncovering Hidden Indoor Air Hazards

Most people assume indoor air is automatically clean. AeroHabit’s **Indoor Air Quality Analysis** visualizes the exact breakdown:

![Indoor Air Quality Analysis](https://raw.githubusercontent.com/Divyanshu-P-22/aerohabit-sustainability-app/main/docs/screenshots/03-indoor-air-quality-analysis.png)
*Figure 3: Factor-by-factor indoor pollutant contributions and targeted mitigation advice.*

Key insights surfaced:
* **Cooking Setup:** LPG cooking with standard chimney adds $+15$ AQI points during meal prep.
* **Cleaning Products:** Chemical sprays contribute $+8$ AQI points in volatile organic compounds (VOCs).
* **Incense/Agarbatti:** Occasional incense adds $+10$ AQI points of fine particulate matter ($\text{PM}_{2.5}$).
* **Indoor Plants:** The user’s $1\text{–}3$ plants only shave off $-5$ AQI points, indicating significant room for improvement.

---

### Step 3: Low-Emission Daily Routine

Knowledge without routine rarely drives change. AeroHabit synthesizes the user’s schedule into a time-blocked daily guide:

![Low-Emission Daily Routine](https://raw.githubusercontent.com/Divyanshu-P-22/aerohabit-sustainability-app/main/docs/screenshots/04-low-emission-daily-routine.png)
*Figure 4: Algorithmic morning schedule balancing ventilation windows, cooking hygiene, and commute alternatives.*

1. **6:00 AM (Air Hygiene):** Wake up & open opposite windows for 30 minutes of cross-ventilation to flush overnight $\text{CO}_2$ buildup.
2. **6:30 AM (Health):** Indoor yoga/exercise rather than outdoor jogging during peak winter smog hours.
3. **7:30 AM (Energy & Air):** Cook breakfast with cookware lids on (saving 25% gas) with exhaust running.
4. **9:00 AM (Mobility):** Commute via petrol car flagged with concrete carpool or metro alternatives to eliminate $2.9\text{ kg CO}_2$ per trip.
5. **Evening (Thermal Efficiency):** Leverage natural ventilation before nightfall, transitioning to optimal AC/fan temperature splits.

---

### Step 4: High-ROI Recommendations & Smart Swaps

AeroHabit avoids vague lecturing by categorizing interventions by **effort level** and quantifying financial savings:

![Personalized Recommendations](https://raw.githubusercontent.com/Divyanshu-P-22/aerohabit-sustainability-app/main/docs/screenshots/05-personalized-recommendations.png)
*Figure 5: Actionable recommendations categorized by category, effort rating, and monthly cost savings in ₹.*

| Category | Recommended Action | Direct Impact | Effort | Monthly Savings |
| :--- | :--- | :--- | :--- | :--- |
| **Transport** | Carpool with colleagues | Save $\sim 1.4\text{ kg CO}_2/\text{day}$ | Easy | **₹1,320/month** |
| **Transport** | Public transit 2 days/week | Save $\sim 0.3\text{ kg CO}_2/\text{day}$ | Medium | **₹600/month** |
| **Energy** | 5-Star LED bulb replacement | Save $\sim 75\%$ lighting energy | Easy | **₹200–₹400/month** |
| **Energy** | Rooftop Solar (*PM Surya Ghar*) | Save $\sim 8.2\text{ kg CO}_2/\text{day}$ | High (one-time) | **₹1,000–₹3,000/month** |
| **Air Quality**| Add 5–8 air-purifying plants | Drop Indoor AQI by $12\text{–}20$ pts | Easy | Better respiratory health |

The companion **Sustainable Alternatives** directory provides one-click visual comparisons for quick lifestyle upgrades:

![Sustainable Alternatives](https://raw.githubusercontent.com/Divyanshu-P-22/aerohabit-sustainability-app/main/docs/screenshots/06-sustainable-alternatives.png)
*Figure 6: Sustainable Alternatives module contrasting high-emission habits with accessible green choices.*

---

### Step 5: The NASA-Backed Indoor Plant Advisor

Plants are the most accessible, natural bio-filters for indoor environments. Based on NASA’s Clean Air Study and the user's indoor AQI score ($155$), AeroHabit computes the recommended plant threshold:

![Indoor Plant Advisor](https://raw.githubusercontent.com/Divyanshu-P-22/aerohabit-sustainability-app/main/docs/screenshots/07-indoor-plant-advisor.png)
*Figure 7: Plant recommendation engine mapping specific cultivars to indoor pollutants and care instructions.*

- **Calculated Need:** At least **8 air-purifying plants** are recommended for this home setup.
- **Specific Botanical Filters:**
  - *Snake Plant (Sansevieria):* Emits nighttime oxygen in bedrooms while absorbing formaldehyde and benzene.
  - *Areca Palm:* Serves as a natural living humidifier while breaking down xylene and toluene.
  - *Money Plant (Pothos):* Thrives in low-light kitchens and filters common indoor VOCs.
  - *Spider Plant & Peace Lily:* Highly effective for carbon monoxide and ammonia mitigation.

---

### Step 6: Translating Data into Tangible Reality

To make impact tangible, the **Impact Explainer** translates abstract kilograms of carbon dioxide into familiar physical metrics:

![Impact Explainer](https://raw.githubusercontent.com/Divyanshu-P-22/aerohabit-sustainability-app/main/docs/screenshots/08-impact-explainer.png)
*Figure 8: Impact Explainer showing real-world equivalents, an interactive 30% reduction scenario, and comparative benchmark bars.*

* **321 Mature Trees** would be required annually just to sequester this household's baseline emissions ($21\text{ kg CO}_2/\text{tree/year}$).
* **35,089 km** in an equivalent petrol car.
* **962,000 LED Bulb Hours** of electrical energy consumption.

#### The 30% Achievable Action Scenario:
Adopting just 3 to 4 easy recommendations (carpooling twice a week, 24°C AC setting, switching to LED bulbs, and mandi produce sourcing) achieves:
* **$-2,021\text{ kg CO}_2$** eliminated per year.
* **₹24,252** in estimated annual pocket savings on fuel and power.
* The ecological equivalent of planting **~96 trees** every year.

---

## 4. How Google Antigravity Accelerated the Build

Building this entire project in a rapid sprint was made possible through **Google Antigravity's agentic coding environment**:

1. **Declarative Architectural Scaffolding:**  
   Instead of manually writing dozens of boilerplate React components, I defined the data contracts (`constants.js`) and mathematical formulas (`calculations.js`) first. Antigravity leveraged these contracts to scaffold layout, forms, gauges, and analytics modules in parallel.

2. **Zero-Configuration UI Polish:**  
   Antigravity cleanly integrated Tailwind CSS v4 and Lucide icons, crafting smooth CSS keyframe animations, glassmorphism cards, and responsive layouts that look native on mobile and desktop.

3. **Subagent Parallelization & Instant Verification:**  
   Using Antigravity's subagents, independent components like the `UserProfileForm` wizard and the `PlantAdvisor` catalog were built and verified simultaneously. Production builds (`vite build`) compiled cleanly into a lightweight static bundle (`~305 KB` JS, `~38 KB` CSS).

4. **Continuous Deployment Workflow:**  
   When ready, Antigravity set up a GitHub Actions CI/CD pipeline directly against my GitHub repository, deploying the application automatically to GitHub Pages with zero external hosting dependencies.

---

## 5. Key Takeaways for Developers & Builders

1. **Hyper-localization drives engagement:** Generic sustainability advice rarely moves users. When an app understands regional grid carbon intensity, local public transit options, and seasonal air inversions, the suggestions immediately feel relevant.
2. **Indoor air quality is a natural gateway to sustainability:** People may feel detached from global carbon statistics, but everyone cares about the air their family breathes inside their home. Connecting daily lifestyle habits to indoor AQI makes climate action immediate and personal.
3. **Agentic workflows redefine prototype-to-production velocity:** Pairing Google Antigravity with modern frontend tooling allows developers to focus on domain logic, data models, and user experience while AI handles component wiring, responsive design, and deployment pipelines.

---

## 🔗 Try It Out & Explore the Code

* 🌐 **Live Application:** [https://divyanshu-p-22.github.io/aerohabit-sustainability-app/](https://divyanshu-p-22.github.io/aerohabit-sustainability-app/)
* 💻 **GitHub Repository:** [https://github.com/Divyanshu-P-22/aerohabit-sustainability-app](https://github.com/Divyanshu-P-22/aerohabit-sustainability-app)
* 👤 **Connect with me on LinkedIn:** [Divyanshu Prajapat](https://www.linkedin.com/in/divyanshu-prajapat-8841612a3/)
* ✍️ **Medium Profile:** [@divyanshu.prajapat22](https://medium.com/@divyanshu.prajapat22)

*Built with passion for PromptWars: Virtual (Challenge 6) by Hack2skill.*

---

*If you found this breakdown useful, feel free to give it a clap 👏 on Medium, star the repository on GitHub, or share your thoughts in the comments below!*
