# CivicSense AI split source

This workspace contains the split version of the original single-file HTML app. Open `index.html` in a browser to run it.

The HTML markup remains in `index.html`, shared styles live in `src/styles/main.css`, and browser scripts are split by feature under `src/`. The scripts are intentionally loaded as classic browser scripts so the existing inline HTML handlers keep working.
# CivicSense AI 🏙️

**Your city. Your voice. Powered by AI.**

CivicSense AI is a community-driven civic technology platform for Hyderabad and Telangana that unifies complaint reporting, government scheme discovery, local issue tracking, and ward-level civic information — all in one AI-powered web application.

---

## 🌟 The Vision

Citizens of Hyderabad navigate multiple disconnected systems — GHMC for complaints, Mee Seva for schemes, ward offices for local information. CivicSense AI collapses all of this into a single, intelligent, multilingual platform that works for farmers in Medchal and residents in Banjara Hills alike.

---

## 🚀 Core Features

### 1. 🔐 User Account System
- Secure sign-up and login with Aadhaar-linked profile
- Personal profile stores occupation, land ownership, income bracket, and family data
- Ward and municipality auto-detected based on registered address
- Profile data drives AI-matched scheme recommendations

### 2. 📍 Automatic Location Detection
- Browser-based GPS detection on login/first use
- Reverse-geocodes coordinates to ward, zone, and GHMC division
- Updates ward dashboard automatically based on detected location
- Manual override available for users with multiple properties

### 3. 🚧 Complaint Reporting
- File complaints to GHMC across categories: roads, drainage, garbage, streetlights, water supply, parks, encroachment
- Photo/video upload with auto-attached GPS coordinates
- Priority levels: Normal, Urgent, Emergency
- SMS and WhatsApp status updates
- Complaint history with resolution tracking

### 4. 🎁 Scheme Assistant (AI-Powered)
- AI analyses user profile and surfaces matched Central + Telangana government schemes
- Conversational interface for eligibility questions in English, Telugu, and Hindi
- Direct document checklists and MRO/AEO contact routing
- Covered schemes include: Rythu Bharosa, PM-KISAN, Aarogyasri, KCC, Kalyana Lakshmi, and 50+ more

### 5. 🗺️ Local Issue Reporting
- Community-sourced issue map pinned to ward boundaries
- Upvote mechanism: issues crossing 50 upvotes auto-escalate to formal GHMC complaint
- Trust tiers: Reported → Active → Escalated → Resolved
- Filter by category, distance, and urgency

### 6. 🏛️ Ward / Municipality Information
- Elected representative contacts (councillor, MLA, MRO)
- Ward budget allocation and utilisation tracking
- Pending development works with contractor and timeline details
- Office hours, helpline numbers, and Mee Seva centre locations

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js · Tailwind CSS · Mapbox GL JS |
| Backend | Node.js · Express.js |
| Database | PostgreSQL · PostGIS (geospatial queries) |
| Auth | JWT · Aadhaar OTP (optional) |
| AI/LLM | Claude API (scheme assistant, complaint triage) · Gemini Vision (photo processing) |
| Location | Browser Geolocation API · Google Maps Reverse Geocoding |
| Notifications | Twilio SMS · WhatsApp Business API |

---

## 🏗️ Getting Started

### Prerequisites

- Node.js v18+
- PostgreSQL 15+ with PostGIS extension
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/civicsense-ai.git
cd civicsense-ai

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env with your API keys and DB credentials

# Set up the database
npm run db:migrate
npm run db:seed

# Start development server
npm run dev
```

### Environment Variables

```
DATABASE_URL=postgresql://user:pass@localhost:5432/civicsense
CLAUDE_API_KEY=your_claude_api_key
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_MAPS_KEY=your_maps_api_key
MAPBOX_TOKEN=your_mapbox_token
TWILIO_SID=your_twilio_sid
TWILIO_TOKEN=your_twilio_auth_token
JWT_SECRET=your_jwt_secret
```

---

## 📁 Project Structure

```
civicsense-ai/
├── client/                  # React frontend
│   ├── src/
│   │   ├── screens/         # Home, Complaint, Scheme, Local, Ward
│   │   ├── components/      # Reusable UI components
│   │   ├── hooks/           # useLocation, useAuth, useSchemes
│   │   └── services/        # API clients
├── server/                  # Node.js backend
│   ├── routes/              # REST API endpoints
│   ├── controllers/
│   ├── models/              # DB schemas
│   └── services/
│       ├── ai/              # Claude + Gemini integrations
│       ├── geo/             # PostGIS queries
│       └── notify/          # SMS / WhatsApp
├── agents/                  # AI agent definitions (see AGENTS.md)
└── docs/
```

---

## 🌐 Languages Supported

- English
- తెలుగు (Telugu)
- हिंदी (Hindi)

---

## 🤝 Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for team roles, workflow, and coding standards.

## 🤖 AI Agents

See [AGENTS.md](./AGENTS.md) for a description of all AI agents powering CivicSense AI.

## 📖 User Manual

See [USER_MANUAL.md](./USER_MANUAL.md) for step-by-step usage instructions.

---

## 📄 License

MIT License. See LICENSE for details.

---

*Built at Swecha Hackathon · Team Glassis*
