# NASA SPACE APPS CHALLENGE 2026
# Outpost Odyssey

> **"Keep the crew alive. Every choice costs something."**  
> *A Junior Astronaut Mission Trainer for the Moon and Mars*

---

## 💡 The Idea: No Perfect Decision, Only Trade-offs

Every system is connected, so a fix in one place becomes a problem in another:

* **More oxygen** &rarr; Uses more electricity.
* **More food** &rarr; Needs power and water.
* **More shielding** &rarr; Spends construction resources.
* **Saving power** &rarr; May leave the crew dark tomorrow.

---

## 🎮 How It Plays: Four Ways In

* **6 Campaign Missions**: From *First Steps* to *Beyond Survival*.
* **5 Free Play Configurations**: Moon or Mars, 5 to 30 days, across three difficulty tiers.
* **3 Challenges**: *Solar Superstorm*, *Blackout at Jezero*, *The Parched Moon*.
* **1 Tutorial**: Commander Maya Lin teaches the meters and life support fundamentals.

---

## 🛰️ Real Engineering: Real Systems Behind the Meters

1. **Life Support (ECLSS)**: Electrolyze recycled water into breathable oxygen and scrub toxic CO₂.
2. **Power**: Solar arrays and batteries carry the crew through the harsh 14-day lunar night.
3. **ISRU (In-Situ Resource Utilization)**: Sinter raw regolith into storm shelters and extract subsurface ice deposits.
4. **Radiation Defense**: Fortify shelters before an ionizing coronal mass ejection arrives.

---

## 🪐 Two Worlds: Moon and Mars Play Differently

* **Artemis Base Alpha (Moon)**:
  * **Location**: Shackleton Crater, Lunar South Pole.
  * **Challenge**: Energy storage decides survival during the lunar night.
  * **Featured Scenario**: *Mission 2: A five-day solar slump.*
* **Ares Colony Prime (Mars)**:
  * **Location**: Jezero Crater.
  * **Challenge**: Atmospheric dust storms choke solar power while water ice is scarce.
  * **Featured Scenario**: *Mission 5: An eight-sol global dust storm.*

---

## 📡 Real Data: Powered by NASA Open Data

* **DONKI (Space Weather Database Of Notifications, Knowledge, Information)**:
  * Live solar flares, coronal mass ejections (CMEs), and geomagnetic storms, proxied securely through a Vercel serverless function (`/api/space-weather`).
* **OSDR (NASA Open Science Data Repository)**:
  * Genuine space biology findings and biomarkers from flight studies `OSD-379`, `OSD-120`, `OSD-473`, `OSD-254`, and `OSD-514`.
* **Offline Resilient Fallback**:
  * A curated historical educational archive seamlessly loads if the NASA API or network connection is unavailable.

---

## 🛠️ Under the Hood & What's Next: Built to Run in a Classroom

* **Tech Stack**:
  * React 19, TypeScript, Vite 7, Tailwind CSS, Zustand, Web Audio API synthesizer, and 15 automated Vitest test suites.
* **Strategic Roadmap**:
  * Autonomous rover expeditions, 3D WebGL habitat view, live Mars weather feeds (InSight/REMS), offline PWA caching, and multilingual localization.
