# 🛡️ SAFE YATRA — Smart Tourist Safety Monitoring & Incident Response System

**Smart India Hackathon 2026 Prototype**  
**Problem Statement:** PS86 | **Theme:** Travel & Tourism | **Team:** MAVERICKS  

---

## 🌟 Executive Overview

**Safe Yatra** is a production-grade, end-to-end tourist safety platform designed for Smart India Hackathon 2026. It combines **Real-Time GPS Geo-Fencing**, **Web Audio API Emergency Sirens**, **Polygon Blockchain Digital Identity**, **AI Risk Telemetry**, and **Direct Authority Command HQ Dispatch** to protect tourists navigating unfamiliar environments across India.

---

## 🚀 Key Features

1. **Sub-Second Geo-Fence Evaluation Engine**:
   - Computes distance against active Safe, Warning, and Red zones using the **Haversine Formula**.
   - Priority hierarchy: `RED` > `WARNING` > `SAFE`.

2. **🚨 Edge-Triggered Red Zone Alert Pipeline**:
   - Automatic transition: `🟢 SAFE` → `🔴 DANGER`.
   - Fullscreen Red Alert overlay with safe evacuation route options.
   - Built-in Web Audio API emergency siren synthesizer (dual-pitch 880Hz/660Hz tone).
   - Web Notification API & Browser Vibration triggers.
   - Automated incident dispatch to central police command.

3. **👮 Authority Command HQ & 4-Stage Lifecycle Timeline**:
   - Executive metrics: Active Tourists, Safe, Warning, Red Zone breaches, Active SOS signals.
   - Live multi-tourist satellite telemetry map.
   - Visual incident lifecycle stepper: `DETECTED` → `ALERTED` → `RESPONDING` → `RESOLVED`.
   - Real-time resolution status sync back to tourist.

4. **🏆 SIH Demo Control Panel**:
   - Fixed floating widget for judges/presenters.
   - 1-Click action triggers: Simulate Safe, Warning, Red Zone breach, Manual SOS distress, Authority response, and Resolution.

5. **🔐 Polygon Blockchain Digital Identity**:
   - Tamper-proof Digital Tourist ID card with dynamic QR code.
   - SHA-256 hash proof generator and simulated Polygon testnet block explorer verification panel.

6. **🧠 AI Tourist Risk Analysis Telemetry**:
   - Multi-factor risk scoring algorithm (Zone threat, time of day, panic flags, historical incident density).
   - Dynamic explanation generator detailing exact risk drivers.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router) & React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS & Lucide Icons
- **Interactive Satellite Mapping**: Leaflet.js & OpenStreetMap
- **Audio Synthesizer**: Web Audio API (`AudioContext`)
- **Crypto & Hash Proofs**: Crypto-JS (SHA-256)
- **Database & State Engine**: MongoDB Mongoose with Reactive Local Fallback

---

## 🔑 Demo Credentials

| Role | Name | Email | Credentials |
| :--- | :--- | :--- | :--- |
| **Tourist** | Demo Tourist | `tourist@safeyatra.gov.in` | Pre-authenticated |
| **Authority** | Inspector R. Sharma | `authority@safeyatra.gov.in` | Pre-authenticated |
| **Admin** | System Admin | `admin@safeyatra.gov.in` | Pre-authenticated |

---

## 💻 Local Installation & Setup

1. **Clone Repository & Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Local Development Server**:
   ```bash
   npm run dev
   ```

3. **Open Browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🎬 3-Minute Judge Demonstration Sequence

1. Open landing page at `http://localhost:3000`.
2. Click **Start Your Safe Journey** or **Launch Tourist App**.
3. In the floating **SIH DEMO CONTROL CENTER** widget at bottom right:
   - Click **`1. Safe Zone`** → Observe `🟢 SAFE` status and green map boundary.
   - Click **`2. Warning`** → Observe `🟡 WARNING` banner and yellow boundary.
   - Click **`3. RED ZONE 🚨`** → Observe instant **`🔴 DANGER`** state, **fullscreen Red Alert modal**, **Web Audio siren tone**, and **incident creation**.
4. Click **Trigger Manual SOS** → Observe panic signal dispatch.
5. In the Demo Control Panel, switch view to **`Authority HQ`**:
   - Observe **🚨 CRITICAL TOURIST ALERT** banner and live tourist marker in Red Zone.
   - Click **`Start Response`** → Observe timeline update to `RESPONDING`.
   - Click **`Resolve Incident`** → Observe timeline update to `RESOLVED`.
6. Switch back to **`Tourist App`** → Observe resolution notice.

---

**Developed for Smart India Hackathon 2026 (PS86) by Team MAVERICKS**
