/* ═══════════════════════════════════════════════════════════
   screens.js — Injects HTML into each screen container.

   Each function below corresponds to one screen (tab).
   Edit the HTML inside each function to change that screen's
   content without touching any other screen.
   ═══════════════════════════════════════════════════════════ */

function buildHomeScreen() {
  document.getElementById('screen-home').innerHTML = `
    <!-- Hero banner -->
    <div class="hero">
      <div class="hero-inner">
        <div class="hero-eyebrow"><i class="fas fa-circle"></i> Live · Serving Ward 42, Banjara Hills</div>
        <h1>Your city.<br><em>Your voice.</em></h1>
        <p>Report issues, discover schemes you're eligible for, and stay connected with your ward — all in one place.</p>
        <div class="search-box">
          <span class="search-icon"><i class="fas fa-search"></i></span>
          <input type="text" id="hero-search" placeholder="Ask anything — schemes, complaints, ward contacts…" onkeypress="handleSearch(event)">
          <button class="search-submit" onclick="openAI()"><i class="fas fa-robot"></i> Ask AI</button>
        </div>
        <div class="ward-row">
          <span class="ward-pill"><i class="fas fa-map-pin"></i> Ward 42 · GHMC Zone 3</span>
          <span class="ward-pill"><i class="fas fa-user"></i> Cllr: Mohd. Rashid Khan</span>
          <span class="ward-pill"><i class="fas fa-bolt"></i> 3 active alerts</span>
        </div>
      </div>
    </div>

    <!-- Action cards -->
    <div class="section">
      <div class="section-header">
        <h2 class="section-title">What do you need?</h2>
      </div>
      <div class="action-grid">
        <div class="action-card complaint" onclick="showScreen('complaint')">
          <div class="card-count">14 open</div>
          <div class="action-icon ic-complaint"><i class="fas fa-road"></i></div>
          <h3>File a Complaint</h3>
          <p>Report potholes, drainage overflow, streetlights, garbage issues to GHMC</p>
        </div>
        <div class="action-card scheme" onclick="showScreen('scheme')">
          <div class="card-count">8 matched</div>
          <div class="action-icon ic-scheme"><i class="fas fa-hand-holding-usd"></i></div>
          <h3>Government Schemes</h3>
          <p>AI-matched benefits from Telangana &amp; Central government for your profile</p>
        </div>
        <div class="action-card local" onclick="showScreen('local')">
          <div class="card-count">23 nearby</div>
          <div class="action-icon ic-local"><i class="fas fa-users"></i></div>
          <h3>Local Issues</h3>
          <p>Upvote community-reported issues in your area to escalate them faster</p>
        </div>
        <div class="action-card ward" onclick="showScreen('ward')">
          <div class="card-count">8 pending</div>
          <div class="action-icon ic-ward"><i class="fas fa-city"></i></div>
          <h3>Ward Information</h3>
          <p>Councillor contacts, ward budget, pending development works &amp; office hours</p>
        </div>
      </div>
    </div>

    <!-- Alerts + ward sidebar -->
    <div class="section" style="padding-top:0">
      <div class="two-col">
        <div>
          <div class="section-header">
            <h2 class="section-title" style="font-size:22px">Latest alerts</h2>
            <span class="section-link">View all</span>
          </div>
          <div class="alert-list">
            <div class="alert-item">
              <div class="alert-dot dot-new"></div>
              <div class="alert-body">
                <strong>Rythu Bharosa disbursement begins Dec 1</strong>
                <p>Eligible farmers in Telangana will receive ₹6,000/acre. Check your status under Schemes.</p>
              </div>
              <span class="alert-time">2h ago</span>
            </div>
            <div class="alert-item">
              <div class="alert-dot dot-warn"></div>
              <div class="alert-body">
                <strong>Your complaint #4821 updated</strong>
                <p>Pothole at Road No. 8 — repair crew assigned. Estimated completion: 3 days.</p>
              </div>
              <span class="alert-time">5h ago</span>
            </div>
            <div class="alert-item">
              <div class="alert-dot dot-info"></div>
              <div class="alert-body">
                <strong>Ward 42 drainage upgrade tender awarded</strong>
                <p>Work begins December 15. Temporary traffic diversion near Park Lane expected.</p>
              </div>
              <span class="alert-time">1d ago</span>
            </div>
            <div class="alert-item">
              <div class="alert-dot dot-new"></div>
              <div class="alert-body">
                <strong>Aarogyasri — new hospitals empanelled</strong>
                <p>3 new hospitals in Banjara Hills added to the network. BPL families eligible for cashless treatment.</p>
              </div>
              <span class="alert-time">2d ago</span>
            </div>
          </div>
        </div>

        <div>
          <div class="section-header">
            <h2 class="section-title" style="font-size:22px">Your ward</h2>
          </div>
          <div class="sidebar-card">
            <div class="sidebar-card-header">
              <h4>Ward 42 · Banjara Hills</h4>
              <span style="font-size:11px;color:var(--green-mid);font-weight:600;cursor:pointer" onclick="showScreen('ward')">Full details →</span>
            </div>
            <div class="sidebar-card-body">
              <div class="rep-mini">
                <div class="rep-avatar-lg">M</div>
                <div>
                  <div class="rep-name">Mohd. Rashid Khan</div>
                  <div class="rep-role">Ward Councillor · GHMC Zone 3</div>
                  <div class="contact-row">
                    <button class="contact-btn"><i class="fas fa-phone"></i> Call</button>
                    <button class="contact-btn"><i class="fas fa-envelope"></i> Email</button>
                    <button class="contact-btn"><i class="fab fa-whatsapp"></i> WhatsApp</button>
                  </div>
                </div>
              </div>
              <div class="stats-mini">
                <div class="stat-mini"><div class="val">₹2.4Cr</div><div class="lbl">2024–25 budget</div></div>
                <div class="stat-mini"><div class="val">14</div><div class="lbl">Open complaints</div></div>
                <div class="stat-mini"><div class="val">73%</div><div class="lbl">Resolution rate</div></div>
                <div class="stat-mini"><div class="val">8</div><div class="lbl">Pending works</div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function buildComplaintScreen() {
  document.getElementById('screen-complaint').innerHTML = `
    <div class="screen-layout">
      <div class="screen-main">
        <h2 class="screen-title">File a complaint</h2>
        <p class="screen-sub">Report civic issues directly to GHMC Ward 42. You'll receive SMS/WhatsApp updates on resolution.</p>

        <div class="form-section">
          <label class="form-label">Issue category</label>
          <div class="pill-group">
            <button class="pill active" onclick="selPill(this)">🚧 Roads &amp; Potholes</button>
            <button class="pill" onclick="selPill(this)">💧 Drainage</button>
            <button class="pill" onclick="selPill(this)">🗑️ Garbage</button>
            <button class="pill" onclick="selPill(this)">💡 Streetlights</button>
            <button class="pill" onclick="selPill(this)">🚰 Water Supply</button>
            <button class="pill" onclick="selPill(this)">🌳 Parks &amp; Trees</button>
            <button class="pill" onclick="selPill(this)">🏚️ Encroachment</button>
            <button class="pill" onclick="selPill(this)">📋 Other</button>
          </div>
        </div>

        <div class="form-section">
          <label class="form-label">Describe the issue</label>
          <textarea placeholder="e.g. Large pothole near Jubilee Hills check post on Road No. 8, causing accidents especially at night. Has been here for 2 weeks…"></textarea>
        </div>

        <div class="form-section">
          <label class="form-label">Add photo or video</label>
          <div class="upload-zone" onclick="this.style.borderColor='var(--green-mid)'">
            <i class="fas fa-camera"></i>
            <p>Drag and drop, or click to upload</p>
            <span>JPG, PNG, MP4 · max 20MB</span>
          </div>
        </div>

        <div class="form-section">
          <label class="form-label">Location</label>
          <div class="loc-detect">
            <i class="fas fa-map-marker-alt"></i>
            <div>
              <div class="loc-text">Jubilee Hills, Near Check Post 8</div>
              <div class="loc-sub">Ward 42 · GHMC Zone 3 · 17.4239°N, 78.4088°E</div>
            </div>
            <button class="loc-refresh" title="Re-detect location" onclick="detectLocation()"><i class="fas fa-sync-alt"></i></button>
          </div>
        </div>

        <div class="form-section">
          <label class="form-label">Priority level</label>
          <div class="pill-group">
            <button class="pill active" onclick="selPill(this)">Normal</button>
            <button class="pill saffron" onclick="selPill(this)">⚡ Urgent</button>
            <button class="pill" style="border-color:var(--red)" onclick="selPill(this)">🚨 Emergency</button>
          </div>
        </div>

        <div class="form-section">
          <label class="form-label">Preferred contact for updates</label>
          <div style="display:flex;gap:10px">
            <input type="text" placeholder="Mobile number" style="flex:1">
            <div class="pill-group" style="flex-shrink:0">
              <button class="pill active" onclick="selPill(this)">SMS</button>
              <button class="pill" onclick="selPill(this)"><i class="fab fa-whatsapp"></i> WhatsApp</button>
            </div>
          </div>
        </div>

        <button class="submit-btn" onclick="showToast('✓ Complaint #4824 filed! You will receive updates via SMS.')">
          <i class="fas fa-paper-plane"></i> Submit complaint
        </button>
      </div>

      <div class="screen-aside">
        <h3 class="aside-title">Tips for faster resolution</h3>
        <div class="tip-item"><div class="tip-num">1</div><p><strong>Be specific with location</strong>Enable GPS or add a landmark — "near Jubilee Hills check post" resolves 40% faster.</p></div>
        <div class="tip-item"><div class="tip-num">2</div><p><strong>Add a photo</strong>Complaints with photos are prioritised by GHMC. A clear daytime photo works best.</p></div>
        <div class="tip-item"><div class="tip-num">3</div><p><strong>Mark as urgent if needed</strong>Dangerous issues like open manholes can be marked emergency — this escalates to the ward supervisor.</p></div>
        <div class="tip-item"><div class="tip-num">4</div><p><strong>Share with neighbours</strong>Multiple reports of the same issue signal higher priority to GHMC's system.</p></div>

        <div class="recent-complaints" style="margin-top:28px">
          <div class="aside-title" style="font-size:16px;margin-bottom:12px">Your recent complaints</div>
          <div class="complaint-item">
            <div class="ci-icon ci-road"><i class="fas fa-road"></i></div>
            <div class="ci-main"><strong>Pothole · Road No. 8</strong><span>Filed 3 days ago · #4821</span></div>
            <span class="ci-status status-progress">In progress</span>
          </div>
          <div class="complaint-item">
            <div class="ci-icon ci-drain"><i class="fas fa-tint"></i></div>
            <div class="ci-main"><strong>Drainage overflow · Lane 4</strong><span>Filed 8 days ago · #4798</span></div>
            <span class="ci-status status-resolved">Resolved</span>
          </div>
          <div class="complaint-item">
            <div class="ci-icon ci-garbage"><i class="fas fa-trash"></i></div>
            <div class="ci-main"><strong>Garbage not collected</strong><span>Filed 14 days ago · #4762</span></div>
            <span class="ci-status status-resolved">Resolved</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

function buildSchemeScreen() {
  document.getElementById('screen-scheme').innerHTML = `
    <div class="scheme-layout">
      <div class="scheme-sidebar">
        <div class="profile-banner">
          <div class="pb-avatar">R</div>
          <div class="pb-name">Ravi Kumar</div>
          <div class="pb-detail">Farmer · Age 38 · Medchal district</div>
          <div class="pb-detail">Annual income: ₹1.2L · Land: 2 acres</div>
          <div class="pb-badge"><i class="fas fa-circle"></i> 8 schemes matched to your profile</div>
        </div>

        <div class="filter-section">
          <div class="filter-label">Filter by</div>
          <div class="filter-option active" onclick="selFilter(this)"><i class="fas fa-th"></i> All schemes<div class="filter-dot" style="background:var(--green-accent)"></div></div>
          <div class="filter-option" onclick="selFilter(this)"><i class="fas fa-seedling"></i> Agriculture<div class="filter-dot" style="background:#4CAF78"></div></div>
          <div class="filter-option" onclick="selFilter(this)"><i class="fas fa-heartbeat"></i> Health<div class="filter-dot" style="background:#e57373"></div></div>
          <div class="filter-option" onclick="selFilter(this)"><i class="fas fa-graduation-cap"></i> Education<div class="filter-dot" style="background:#64b5f6"></div></div>
          <div class="filter-option" onclick="selFilter(this)"><i class="fas fa-home"></i> Housing<div class="filter-dot" style="background:#ffb74d"></div></div>
          <div class="filter-option" onclick="selFilter(this)"><i class="fas fa-rupee-sign"></i> Finance<div class="filter-dot" style="background:#aed581"></div></div>
        </div>

        <div class="filter-section">
          <div class="filter-label">Government level</div>
          <div class="filter-option active" onclick="selFilter(this)"><i class="fas fa-layer-group"></i> All</div>
          <div class="filter-option" onclick="selFilter(this)"><i class="fas fa-map"></i> Telangana state</div>
          <div class="filter-option" onclick="selFilter(this)"><i class="fas fa-flag"></i> Central govt.</div>
        </div>

        <div style="padding:14px;background:var(--surface);border-radius:var(--radius);margin-top:4px">
          <div style="font-size:11px;color:var(--ink-muted);margin-bottom:6px;font-weight:600">Update your profile</div>
          <div style="font-size:12px;color:var(--ink-soft);line-height:1.5;margin-bottom:8px">Accurate profile = more schemes. Add your land records, family size, or income proof.</div>
          <button style="width:100%;padding:8px;background:var(--green);color:#fff;border:none;border-radius:8px;font-family:var(--sans);font-size:12px;font-weight:600;cursor:pointer">Update profile</button>
        </div>
      </div>

      <div class="scheme-main">
        <div class="section-header" style="margin-bottom:16px">
          <h2 class="screen-title">Matched schemes</h2>
        </div>
        <div class="scheme-search-bar">
          <i class="fas fa-search"></i>
          <input type="text" placeholder="Search schemes by name or keyword…">
        </div>

        <div class="scheme-results">
          <!-- Rythu Bharosa -->
          <div class="scheme-card featured">
            <div class="sc-header">
              <div class="sc-icon sc-green"><i class="fas fa-seedling"></i></div>
              <div class="sc-meta">
                <div class="sc-name">Rythu Bharosa (formerly Rythu Bandhu)</div>
                <div class="sc-tags"><span class="sc-tag tag-state">Telangana</span><span class="sc-tag tag-high">High match</span></div>
              </div>
              <div class="sc-match"><div class="sc-match-pct">98%</div><div class="sc-match-lbl">match</div></div>
            </div>
            <p class="sc-desc">Investment support of ₹6,000 per acre per season (₹12,000/year) for all landowner farmers in Telangana. Disbursed directly to bank accounts before Kharif and Rabi sowing seasons.</p>
            <div class="sc-benefit"><i class="fas fa-arrow-up"></i><strong>₹24,000 / year for your 2-acre holding · Next disbursement: Dec 1, 2024</strong></div>
            <div class="sc-actions">
              <button class="sc-btn sc-btn-primary" onclick="openAI('What documents do I need for Rythu Bharosa scheme?')"><i class="fas fa-file-alt"></i> Check documents</button>
              <button class="sc-btn sc-btn-sec"><i class="fas fa-external-link-alt"></i> Official portal</button>
              <button class="sc-btn sc-btn-sec"><i class="fas fa-map-marker-alt"></i> Nearest MRO</button>
            </div>
          </div>

          <!-- PM-KISAN -->
          <div class="scheme-card">
            <div class="sc-header">
              <div class="sc-icon sc-blue"><i class="fas fa-flag"></i></div>
              <div class="sc-meta">
                <div class="sc-name">PM-KISAN</div>
                <div class="sc-tags"><span class="sc-tag tag-central">Central</span><span class="sc-tag tag-high">Enrolled</span></div>
              </div>
              <div class="sc-match"><div class="sc-match-pct">95%</div><div class="sc-match-lbl">match</div></div>
            </div>
            <p class="sc-desc">Central government income support of ₹6,000/year in 3 installments to small &amp; marginal farmers. Paid directly to bank account via DBT.</p>
            <div class="sc-benefit" style="background:var(--blue-light)"><i class="fas fa-check-circle" style="color:var(--blue)"></i><strong style="color:var(--blue)">You are enrolled · Next installment: Dec 2024 (₹2,000)</strong></div>
            <div class="sc-actions">
              <button class="sc-btn sc-btn-primary" style="background:var(--blue)" onclick="openAI('How to check my PM-KISAN installment status?')"><i class="fas fa-search"></i> Check status</button>
              <button class="sc-btn sc-btn-sec"><i class="fas fa-external-link-alt"></i> PM-KISAN portal</button>
            </div>
          </div>

          <!-- Aarogyasri -->
          <div class="scheme-card">
            <div class="sc-header">
              <div class="sc-icon sc-saffron"><i class="fas fa-heartbeat"></i></div>
              <div class="sc-meta">
                <div class="sc-name">Aarogyasri Health Scheme</div>
                <div class="sc-tags"><span class="sc-tag tag-state">Telangana</span><span class="sc-tag tag-med">Check eligibility</span></div>
              </div>
              <div class="sc-match"><div class="sc-match-pct">72%</div><div class="sc-match-lbl">match</div></div>
            </div>
            <p class="sc-desc">Free health coverage up to ₹5 lakh for BPL families at 600+ empanelled hospitals across Telangana. Covers 2,500+ medical procedures.</p>
            <div class="sc-benefit" style="background:var(--saffron-light)"><i class="fas fa-info-circle" style="color:var(--saffron)"></i><strong style="color:var(--saffron)">Need BPL certificate to confirm eligibility</strong></div>
            <div class="sc-actions">
              <button class="sc-btn sc-btn-primary" style="background:var(--saffron)" onclick="openAI('Am I eligible for Aarogyasri? What documents are needed?')"><i class="fas fa-clipboard-check"></i> Check eligibility</button>
              <button class="sc-btn sc-btn-sec"><i class="fas fa-hospital"></i> Find hospitals</button>
            </div>
          </div>

          <!-- KCC -->
          <div class="scheme-card">
            <div class="sc-header">
              <div class="sc-icon sc-gold"><i class="fas fa-tractor"></i></div>
              <div class="sc-meta">
                <div class="sc-name">PM Kisan Samman Nidhi + KCC</div>
                <div class="sc-tags"><span class="sc-tag tag-central">Central</span><span class="sc-tag tag-high">High match</span></div>
              </div>
              <div class="sc-match"><div class="sc-match-pct">88%</div><div class="sc-match-lbl">match</div></div>
            </div>
            <p class="sc-desc">Kisan Credit Card linked to PM-KISAN provides short-term credit up to ₹3 lakh at 4% interest for agricultural needs.</p>
            <div class="sc-benefit" style="background:var(--gold-light)"><i class="fas fa-credit-card" style="color:var(--gold)"></i><strong style="color:var(--gold)">Credit up to ₹3L at 4% — no collateral needed</strong></div>
            <div class="sc-actions">
              <button class="sc-btn sc-btn-primary" style="background:var(--gold);border-color:var(--gold)" onclick="openAI('How to get a Kisan Credit Card in Telangana?')"><i class="fas fa-info-circle"></i> Learn more</button>
              <button class="sc-btn sc-btn-sec"><i class="fas fa-university"></i> Nearest bank</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function buildLocalScreen() {
  document.getElementById('screen-local').innerHTML = `
    <div class="local-layout">
      <!-- Ward map (SVG) -->
      <div class="map-area">
        <svg class="map-svg-container" viewBox="0 0 700 600" xmlns="http://www.w3.org/2000/svg">
          <rect width="700" height="600" fill="#dce8d4"/>
          <!-- Roads -->
          <line x1="0" y1="200" x2="700" y2="200" stroke="#fff" stroke-width="12"/>
          <line x1="0" y1="350" x2="700" y2="350" stroke="#fff" stroke-width="8"/>
          <line x1="200" y1="0" x2="200" y2="600" stroke="#fff" stroke-width="10"/>
          <line x1="450" y1="0" x2="450" y2="600" stroke="#fff" stroke-width="7"/>
          <line x1="0" y1="480" x2="700" y2="480" stroke="#fff" stroke-width="6"/>
          <!-- Road labels -->
          <text x="350" y="194" text-anchor="middle" font-size="10" fill="#888" font-family="DM Sans,sans-serif" font-weight="500">Road No. 12 (Main)</text>
          <text x="100" y="195" text-anchor="middle" font-size="10" fill="#888" font-family="DM Sans,sans-serif">Road No. 8</text>
          <!-- City blocks -->
          <rect x="20"  y="220" width="160" height="110" rx="6" fill="#c8dac0" opacity="0.6"/>
          <rect x="220" y="220" width="200" height="110" rx="6" fill="#c8dac0" opacity="0.6"/>
          <rect x="470" y="220" width="210" height="110" rx="6" fill="#c8dac0" opacity="0.5"/>
          <rect x="20"  y="370" width="160" height="90"  rx="6" fill="#c8dac0" opacity="0.6"/>
          <rect x="220" y="370" width="200" height="90"  rx="6" fill="#c8dac0" opacity="0.5"/>
          <rect x="470" y="370" width="210" height="90"  rx="6" fill="#c8dac0" opacity="0.5"/>
          <!-- Park -->
          <rect x="20" y="50" width="160" height="130" rx="8" fill="#b8d4b0" opacity="0.7"/>
          <text x="100" y="118" text-anchor="middle" font-size="11" fill="#5a8a5a" font-family="DM Sans,sans-serif" font-weight="500">🌳 Jubilee Park</text>
          <!-- Issue pins -->
          <circle cx="120" cy="200" r="14" fill="#E63946" opacity="0.9"/>
          <text x="120" y="205" text-anchor="middle" font-size="11" fill="#fff" font-family="DM Sans,sans-serif">💧</text>
          <circle cx="340" cy="350" r="14" fill="#E07B39" opacity="0.9"/>
          <text x="340" y="355" text-anchor="middle" font-size="11" fill="#fff" font-family="DM Sans,sans-serif">💡</text>
          <circle cx="560" cy="200" r="14" fill="#E07B39" opacity="0.9"/>
          <text x="560" y="205" text-anchor="middle" font-size="11" fill="#fff" font-family="DM Sans,sans-serif">🗑️</text>
          <circle cx="300" cy="200" r="14" fill="#2E7D55" opacity="0.85"/>
          <text x="300" y="205" text-anchor="middle" font-size="11" fill="#fff" font-family="DM Sans,sans-serif">✓</text>
          <circle cx="450" cy="420" r="14" fill="#1B4F8A" opacity="0.9"/>
          <text x="450" y="425" text-anchor="middle" font-size="11" fill="#fff" font-family="DM Sans,sans-serif">🚧</text>
          <!-- You are here -->
          <circle cx="350" cy="270" r="18" fill="none" stroke="#1B5E3B" stroke-width="3" opacity="0.8"/>
          <circle cx="350" cy="270" r="7" fill="#1B5E3B"/>
          <text x="350" y="255" text-anchor="middle" font-size="10" fill="#1B5E3B" font-family="DM Sans,sans-serif" font-weight="600">You</text>
          <!-- Legend -->
          <rect x="14" y="510" width="240" height="76" rx="8" fill="rgba(255,255,255,0.92)"/>
          <circle cx="32" cy="530" r="7" fill="#E63946"/><text x="45" y="534" font-size="10" fill="#333" font-family="DM Sans,sans-serif">Urgent issue</text>
          <circle cx="32" cy="550" r="7" fill="#E07B39"/><text x="45" y="554" font-size="10" fill="#333" font-family="DM Sans,sans-serif">Active issue</text>
          <circle cx="32" cy="570" r="7" fill="#2E7D55"/><text x="45" y="574" font-size="10" fill="#333" font-family="DM Sans,sans-serif">Resolved</text>
          <circle cx="130" cy="530" r="7" fill="#1B4F8A"/><text x="143" y="534" font-size="10" fill="#333" font-family="DM Sans,sans-serif">Infrastructure</text>
          <circle cx="130" cy="550" r="7" fill="none" stroke="#1B5E3B" stroke-width="2.5"/><circle cx="130" cy="550" r="3" fill="#1B5E3B"/>
          <text x="143" y="554" font-size="10" fill="#333" font-family="DM Sans,sans-serif">Your location</text>
        </svg>
        <div class="map-overlay-controls">
          <button class="map-ctrl-btn active"><i class="fas fa-layer-group"></i> All issues</button>
          <button class="map-ctrl-btn" onclick="this.classList.toggle('active')"><i class="fas fa-fire"></i> Urgent only</button>
          <button class="map-ctrl-btn" onclick="this.classList.toggle('active')"><i class="fas fa-crosshairs"></i> My area</button>
        </div>
      </div>

      <!-- Issue list panel -->
      <div class="issues-panel">
        <div class="issues-header">
          <h3>Ward 42 issues</h3>
          <div class="filter-tabs">
            <button class="f-tab active" onclick="selFTab(this)">All (23)</button>
            <button class="f-tab" onclick="selFTab(this)">Urgent (4)</button>
            <button class="f-tab" onclick="selFTab(this)">Resolved (11)</button>
          </div>
        </div>

        <div class="issue-list">
          <div class="issue-card">
            <div class="issue-header"><span class="issue-cat cat-drain">Drainage</span><div class="issue-title">Overflowing drain on Road No. 12</div></div>
            <div class="issue-meta"><span><i class="fas fa-map-marker-alt" style="font-size:10px"></i> 0.3 km away</span><span><i class="fas fa-clock" style="font-size:10px"></i> 2 days ago</span><button class="upvote-btn" onclick="upvote(this,42)"><i class="fas fa-arrow-up"></i> 42</button></div>
          </div>
          <div class="issue-card" style="border-color:var(--red);border-width:1.5px">
            <div class="issue-header"><span class="issue-cat cat-road" style="background:var(--red-light);color:var(--red)">🚨 Urgent</span><div class="issue-title">Open manhole near school entrance, Lane 7</div></div>
            <div class="issue-meta"><span><i class="fas fa-map-marker-alt" style="font-size:10px"></i> 0.5 km away</span><span><i class="fas fa-clock" style="font-size:10px"></i> 6 hours ago</span><button class="upvote-btn" onclick="upvote(this,87)"><i class="fas fa-arrow-up"></i> 87</button></div>
          </div>
          <div class="issue-card">
            <div class="issue-header"><span class="issue-cat cat-light">Streetlight</span><div class="issue-title">Broken streetlight near Park Lane junction</div></div>
            <div class="issue-meta"><span><i class="fas fa-map-marker-alt" style="font-size:10px"></i> 0.6 km away</span><span><i class="fas fa-clock" style="font-size:10px"></i> 5 days ago</span><button class="upvote-btn" onclick="upvote(this,18)"><i class="fas fa-arrow-up"></i> 18</button></div>
          </div>
          <div class="issue-card">
            <div class="issue-header"><span class="issue-cat cat-garbage">Garbage</span><div class="issue-title">Garbage not collected for 4+ days, near market</div></div>
            <div class="issue-meta"><span><i class="fas fa-map-marker-alt" style="font-size:10px"></i> 1.1 km away</span><span><i class="fas fa-clock" style="font-size:10px"></i> 4 days ago</span><button class="upvote-btn voted" onclick="upvote(this,31)"><i class="fas fa-arrow-up"></i> 31</button></div>
          </div>
          <div class="issue-card" style="opacity:0.65">
            <div class="issue-header"><span class="issue-cat" style="background:var(--green-light);color:var(--green-mid)">✓ Resolved</span><div class="issue-title">Pothole on Jubilee Hills main road</div></div>
            <div class="issue-meta"><span><i class="fas fa-map-marker-alt" style="font-size:10px"></i> 1.4 km away</span><span style="color:var(--green-mid)"><i class="fas fa-check-circle" style="font-size:10px"></i> Resolved in 3 days</span><button class="upvote-btn" style="cursor:default"><i class="fas fa-arrow-up"></i> 67</button></div>
          </div>
        </div>

        <button class="add-issue-btn" onclick="showToast('📍 Tap the map to pin your issue location, then describe it')">
          <i class="fas fa-plus"></i> Report a new issue
        </button>
      </div>
    </div>
  `;
}

function buildWardScreen() {
  document.getElementById('screen-ward').innerHTML = `
    <div class="ward-layout">
      <div class="ward-left">
        <h2 class="screen-title">Ward 42 · Banjara Hills</h2>
        <p class="screen-sub" style="margin-bottom:24px">GHMC Zone 3 · Greater Hyderabad Municipal Corporation</p>

        <!-- Councillor card -->
        <div class="rep-card-full">
          <div class="rcf-top">
            <div class="rcf-avatar">M</div>
            <div>
              <div class="rcf-name">Mohd. Rashid Khan</div>
              <div class="rcf-role">Ward Councillor, Ward 42</div>
              <div class="rcf-since">Elected 2020 · Next election: Feb 2026</div>
            </div>
          </div>
          <div class="rcf-contacts">
            <div class="rcf-contact"><i class="fas fa-phone"></i> 040-2345-6789</div>
            <div class="rcf-contact"><i class="fas fa-envelope"></i> ward42@ghmc.gov.in</div>
            <div class="rcf-contact"><i class="fab fa-whatsapp"></i> WhatsApp</div>
            <div class="rcf-contact"><i class="fas fa-clock"></i> Mon–Fri, 10am–5pm</div>
          </div>
        </div>

        <!-- Stats -->
        <div class="ward-stats">
          <div class="ward-stat"><div class="ws-val">₹2.4Cr</div><div class="ws-lbl">Annual budget 2024–25</div></div>
          <div class="ward-stat"><div class="ws-val">14</div><div class="ws-lbl">Open complaints</div></div>
          <div class="ward-stat"><div class="ws-val">73%</div><div class="ws-lbl">Resolution rate</div></div>
          <div class="ward-stat"><div class="ws-val">28,400</div><div class="ws-lbl">Registered voters</div></div>
          <div class="ward-stat"><div class="ws-val">8</div><div class="ws-lbl">Pending works</div></div>
          <div class="ward-stat"><div class="ws-val">4.2 days</div><div class="ws-lbl">Avg resolution time</div></div>
        </div>

        <!-- Development works -->
        <div class="works-table">
          <div class="wt-header"><h4>Development works</h4><span style="font-size:11px;color:var(--ink-muted)">Updated Nov 28, 2024</span></div>
          <div class="wt-row">
            <div class="wt-icon" style="background:var(--saffron-light);color:var(--saffron)"><i class="fas fa-road"></i></div>
            <div class="wt-info"><div class="wt-name">Road resurfacing — Road No. 8 (2.3 km)</div><div class="wt-detail">Contractor: V.S. Infra · Est. completion: Jan 15, 2025</div></div>
            <span class="status-badge sb-ongoing">Ongoing</span>
          </div>
          <div class="wt-row">
            <div class="wt-icon" style="background:var(--blue-light);color:var(--blue)"><i class="fas fa-tint"></i></div>
            <div class="wt-info"><div class="wt-name">Underground drainage network upgrade</div><div class="wt-detail">Tender awarded · Work begins Dec 15, 2024</div></div>
            <span class="status-badge sb-planned">Planned</span>
          </div>
          <div class="wt-row">
            <div class="wt-icon" style="background:var(--gold-light);color:var(--gold)"><i class="fas fa-lightbulb"></i></div>
            <div class="wt-info"><div class="wt-name">LED streetlight replacement (180 units)</div><div class="wt-detail">All 180 units pending · Budget: ₹18L</div></div>
            <span class="status-badge sb-planned">Planned</span>
          </div>
          <div class="wt-row">
            <div class="wt-icon" style="background:var(--green-light);color:var(--green-mid)"><i class="fas fa-leaf"></i></div>
            <div class="wt-info"><div class="wt-name">Jubilee Park renovation</div><div class="wt-detail">Completed Oct 12, 2024 · ₹22L spent</div></div>
            <span class="status-badge sb-done">Done</span>
          </div>
          <div class="wt-row">
            <div class="wt-icon" style="background:var(--green-light);color:var(--green-mid)"><i class="fas fa-school"></i></div>
            <div class="wt-info"><div class="wt-name">ZPHS boundary wall reconstruction</div><div class="wt-detail">Completed Sep 2024</div></div>
            <span class="status-badge sb-done">Done</span>
          </div>
        </div>
      </div>

      <div class="ward-right">
        <h2 class="screen-title" style="font-size:24px">Budget breakdown</h2>
        <p class="screen-sub">Financial year 2024–25</p>

        <div class="budget-card">
          <div class="budget-title">Total allocated budget</div>
          <div class="budget-amount">₹2,40,00,000</div>
          <div class="budget-bar"><div class="budget-fill" style="width:61%"></div></div>
          <div style="font-size:11px;color:var(--ink-muted);margin-bottom:12px">61% utilised (₹1.46 Cr) · ₹94L remaining</div>
          <div class="budget-items">
            <div class="bi-row"><div class="bi-dot" style="background:#1B5E3B"></div><div class="bi-label">Roads &amp; infrastructure</div><div class="bi-val">₹82L</div></div>
            <div class="bi-row"><div class="bi-dot" style="background:#2E7D55"></div><div class="bi-label">Drainage &amp; sanitation</div><div class="bi-val">₹56L</div></div>
            <div class="bi-row"><div class="bi-dot" style="background:#4CAF78"></div><div class="bi-label">Parks &amp; green spaces</div><div class="bi-val">₹28L</div></div>
            <div class="bi-row"><div class="bi-dot" style="background:#C8941A"></div><div class="bi-label">Street lighting</div><div class="bi-val">₹22L</div></div>
            <div class="bi-row"><div class="bi-dot" style="background:#1B4F8A"></div><div class="bi-label">Education infrastructure</div><div class="bi-val">₹18L</div></div>
            <div class="bi-row"><div class="bi-dot" style="background:#9B9B9B"></div><div class="bi-label">Administrative &amp; misc.</div><div class="bi-val">₹34L</div></div>
          </div>
        </div>

        <div style="background:var(--white);border:1px solid var(--border);border-radius:var(--radius-lg);padding:20px">
          <div style="font-size:14px;font-weight:600;color:var(--ink);margin-bottom:14px">Useful contacts</div>
          <div style="display:flex;flex-direction:column;gap:10px">
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:var(--surface);border-radius:8px">
              <div><div style="font-size:12px;font-weight:600;color:var(--ink)">GHMC Ward Office</div><div style="font-size:11px;color:var(--ink-muted)">Banjara Hills, Road No. 10</div></div>
              <div style="font-size:12px;color:var(--green-mid);font-weight:500">040-2345-6780</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:var(--surface);border-radius:8px">
              <div><div style="font-size:12px;font-weight:600;color:var(--ink)">GHMC Helpline</div><div style="font-size:11px;color:var(--ink-muted)">24×7 civic complaint line</div></div>
              <div style="font-size:12px;color:var(--green-mid);font-weight:500">1800-120-4455</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:var(--surface);border-radius:8px">
              <div><div style="font-size:12px;font-weight:600;color:var(--ink)">Mee Seva Centre</div><div style="font-size:11px;color:var(--ink-muted)">Jubilee Hills, near Tank Bund</div></div>
              <div style="font-size:12px;color:var(--green-mid);font-weight:500">040-2300-1234</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
