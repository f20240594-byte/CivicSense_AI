/* ═══════════════════════════════════════════════════════════
   data.js — Static application data
   Edit users, ward boundaries, and dummy content here.
   ═══════════════════════════════════════════════════════════ */

// ── Demo user accounts ────────────────────────────────────
// In production replace this with a real API call.
const USERS_DB = [
  {
    mobile: '9876543210',
    name: 'Ravi Kumar',
    initials: 'RK',
    occupation: 'Farmer',
    income: '₹1.2L',
    land: '2 acres',
    district: 'Medchal',
    ward: 42,
    zone: 'Zone 3',
    councillor: 'Mohd. Rashid Khan',
    area: 'Banjara Hills',
  },
  {
    mobile: '9000011111',
    name: 'Priya Sharma',
    initials: 'PS',
    occupation: 'Teacher',
    income: '₹4.5L',
    land: '0 acres',
    district: 'Hyderabad',
    ward: 18,
    zone: 'Zone 1',
    councillor: 'K. Venkatesh',
    area: 'Ameerpet',
  },
  {
    mobile: '9000022222',
    name: 'Mohammed Ali',
    initials: 'MA',
    occupation: 'Street Vendor',
    income: '₹0.8L',
    land: '0 acres',
    district: 'Hyderabad',
    ward: 65,
    zone: 'Zone 4',
    councillor: 'S. Lakshmi Devi',
    area: 'Begum Bazar',
  },
];

// ── Ward geographic boundaries ────────────────────────────
// Used by location.js to match GPS coordinates to a ward.
const WARD_GEO = [
  { ward: 42, area: 'Banjara Hills', zone: 'Zone 3', latMin: 17.40, latMax: 17.45, lngMin: 78.40, lngMax: 78.44, councillor: 'Mohd. Rashid Khan', mobile: '040-2345-6789' },
  { ward: 18, area: 'Ameerpet',      zone: 'Zone 1', latMin: 17.43, latMax: 17.47, lngMin: 78.44, lngMax: 78.48, councillor: 'K. Venkatesh',       mobile: '040-2233-4455' },
  { ward: 65, area: 'Begum Bazar',   zone: 'Zone 4', latMin: 17.37, latMax: 17.41, lngMin: 78.46, lngMax: 78.50, councillor: 'S. Lakshmi Devi',    mobile: '040-2456-7890' },
  { ward: 10, area: 'Jubilee Hills', zone: 'Zone 2', latMin: 17.41, latMax: 17.45, lngMin: 78.39, lngMax: 78.42, councillor: 'P. Ramesh Kumar',    mobile: '040-2567-8901' },
];

// ── Global app state ──────────────────────────────────────
let currentUser = null;
let appState = { screen: 'home', lang: 'en' };
