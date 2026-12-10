// ==========================================
// PNG FLEET HUB - CONFIGURATION & BRANDING
// ==========================================
const APP_CONFIG = {
  companyName: "Kwik Moni Limited",
  systemTitle: "Fleet Monitoring Hub",
  currency: "PGK",
  departments: [
    "Sales",
    "Collections",
    "Operations",
    "Administration",
    "HR",
    "Executive",
    "Finance"
  ]
};

// Supabase Cloud Connection
const SUPABASE_URL = 'https://byyrztucqrdqaeogjxsh.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_JU7W4ar5eOgwMwGHRquq9w_s8AYP94K';

// Initialize Supabase Client
const db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Load mobile sign-in layout fixes.
const mobileStylesheet = document.createElement("link");
mobileStylesheet.rel = "stylesheet";
mobileStylesheet.href = new URL("./mobile.css", document.currentScript.src).href;
document.head.appendChild(mobileStylesheet);

