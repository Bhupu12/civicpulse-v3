// ============================================================
// CivicPulse — config.js
// Replace all YOUR_* values with your actual keys
// NEVER commit this file to GitHub with real keys!
// ============================================================

const CONFIG = {
  // ── SUPABASE ──────────────────────────────────────────────
  // Get from: https://supabase.com → Your Project → Settings → API
  SUPABASE_URL:      "YOUR_SUPABASE_URL",        // e.g. https://abcxyz.supabase.co
  SUPABASE_ANON_KEY: "YOUR_SUPABASE_ANON_KEY",   // The "anon public" key

  // ── GOOGLE MAPS ───────────────────────────────────────────
  // Get from: https://console.cloud.google.com → APIs & Services → Credentials
  // Enable: Maps JavaScript API + Geocoding API + Places API
  GOOGLE_MAPS_KEY: "YOUR_GOOGLE_MAPS_API_KEY",

  // ── APP SETTINGS ──────────────────────────────────────────
  VOTE_THRESHOLD:  50,             // votes needed to trigger council report
  DEFAULT_CITY:    "Islington",    // your borough/city name
  DEFAULT_LAT:     51.5465,        // city centre lat (for map initial view)
  DEFAULT_LNG:    -0.1058,         // city centre lng

  // Council email (if not using the edge function, can email directly)
  COUNCIL_EMAIL:   "reports@yourcouncil.gov.uk",
};

// Don't modify below this line
if (typeof window !== "undefined") window.CONFIG = CONFIG;
if (typeof module !== "undefined") module.exports = CONFIG;
