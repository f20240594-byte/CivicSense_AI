# Team Contributions 👥

Project: **CivicSense AI**

To ensure we deliver a high-quality demo by 1:00 PM tomorrow, responsibilities are distributed across four pillars. Each member owns one pillar end-to-end and is the decision-maker for that domain.

---

### 🎨 Member 1: Frontend & UI/UX Specialist
**Focus**: The "Face" of CivicSense AI.

- **User Account UI**: Login, sign-up, and profile setup screens; Aadhaar/mobile OTP flow
- **Location Detection**: Implement browser Geolocation API; show ward auto-detection banner on first login
- **Navigation & Routing**: Make all topbar tabs fully functional; React Router setup across all 5 screens
- **Complaint Form**: Multi-step complaint filing form with photo upload, GPS pin, and priority selector
- **Scheme Cards**: Matched scheme cards UI with match percentage, benefit amount, and document checklist modal
- **Local Issues Map**: Mapbox integration with color-coded issue pins and upvote interactions
- **Ward Dashboard**: Councillor card, budget visualisation bar, pending works table, contacts panel
- **Responsive Design**: Ensure all screens work on mobile (Android Chrome, minimum 360px viewport)
- **Multilingual Toggles**: Wire EN / తె / हि language switcher to i18n string files

---

### ⚙️ Member 2: Backend & Geospatial Engineer
**Focus**: The "Engine" of CivicSense AI.

- **Auth System**: JWT-based user authentication; register, login, refresh token endpoints
- **User Profile API**: CRUD for user profile (occupation, land, income, ward, family)
- **Geolocation Reverse Geocoding**: Accept lat/lng from frontend → return ward number, zone, councillor ID using PostGIS + GHMC ward boundary GeoJSON
- **Complaint API**: `POST /complaints`, `GET /complaints?ward=42`, status update endpoints
- **Schemes API**: `GET /schemes/match?userId=` — returns ranked schemes based on profile
- **Local Issues API**: `POST /issues`, `GET /issues?lat=&lng=&radius=500`, `POST /issues/:id/upvote`
- **Auto-Escalation Logic**: Trigger formal complaint when issue upvotes cross 50
- **Ward Info API**: Static + dynamic ward data endpoints (budget, works, contacts)
- **Database Schema**: Design tables for users, profiles, complaints, schemes, issues, wards, upvotes
- **PostGIS Queries**: Radius-based vendor/issue search; ward boundary containment checks

---

### 🤖 Member 3: AI & Data Engineer
**Focus**: The "Brain" of CivicSense AI.

- **Claude Scheme Assistant**: Integrate Anthropic Claude API for conversational scheme Q&A; build system prompt with Telangana scheme corpus
- **Gemini Vision Integration**: Use Gemini Vision API to process complaint photos — auto-categorise issue type (pothole, drain, garbage) from image
- **Scheme Matching Engine**: Rule-based + LLM hybrid to rank 50+ schemes against user profile attributes
- **Complaint Triage AI**: Auto-assign priority and department routing from complaint text using Claude
- **Content Generation**: Auto-generate scheme eligibility summaries and document checklists in Telugu/Hindi/English
- **Data Integrity**: Validation checks on complaint and issue submissions (spam detection, duplicate GPS coords)
- **Scheme Data Corpus**: Curate and structure dataset of Telangana + Central schemes with eligibility rules (JSON)
- **Agent Orchestration**: Wire Claude, Gemini, ChatGPT, and Ollama agents per task (see AGENTS.md)

---

### 📊 Member 4: Data, Integration & DevOps
**Focus**: The "Backbone" of CivicSense AI.

- **GHMC Ward Data**: Source and clean ward boundary GeoJSON for all 150 GHMC wards
- **Scheme Dataset**: Compile 50+ Telangana/Central scheme eligibility rules in structured JSON
- **Notification Integration**: Twilio SMS + WhatsApp Business API for complaint status updates
- **Environment Setup**: `.env` configuration, Docker Compose for local dev, deployment to Render/Railway
- **Demo Data Seeding**: Seed realistic Ward 42 data (complaints, issues, budget, works) for demo
- **API Documentation**: Postman collection or Swagger spec for all backend endpoints
- **Demo Recording**: Screen-capture final demo video with voiceover in English + Telugu summary
- **Presentation Deck**: 5-slide pitch deck — problem, solution, demo, tech stack, civic impact

---

## 📅 Roadmap to Demo

### Day 1 — Today

| Time | Goal |
|---|---|
| Setup (1–2h) | Repo initialised, boilerplate scaffolded, `.env` configured, DB running |
| Core (2–5h) | Auth endpoints + login UI working; location detection returning ward number |
| Integration (5–8h) | Complaint form → API → DB round-trip; Scheme matching returning results |
| Night | AI integrations (Claude scheme chat, Gemini photo triage); Local issues map with live pins |

### Day 2 — Tomorrow

| Time | Goal |
|---|---|
| Morning | All 5 screens navigable and functional; language toggle working |
| Midday | Ward auto-detection end-to-end; upvote → escalation logic live |
| 11:00 AM | Feature freeze — no new features, polish only |
| 12:00 PM | Demo recording; README and docs finalised |
| 1:00 PM | **Submission deadline** |

---

## 🔀 Git Workflow

```bash
# Branch naming
feature/member1-complaint-form
feature/member2-auth-api
feature/member3-scheme-ai
feature/member4-ward-data

# PR process: open PR → 1 review → merge to main
# Commit format: feat: | fix: | docs: | chore:
```

---

## 🧪 Definition of "Done" for Demo

- [ ] User can sign up, log in, and see their ward auto-detected
- [ ] User can file a complaint with photo and GPS location
- [ ] Scheme assistant returns at least 3 matched schemes for a farmer profile
- [ ] Local issues map shows 5+ pins with working upvote
- [ ] Ward info page shows councillor, budget, and 3 pending works
- [ ] AI chat answers scheme eligibility question in Telugu
