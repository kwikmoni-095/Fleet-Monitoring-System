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
    "Finance",
    "Leagal",
    "Commercial Loans",
    "Compliance"
  ]
};

// Supabase Cloud Connection
const SUPABASE_URL = 'https://byyrztucqrdqaeogjxsh.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ5eXJ6dHVjcXJkcWFlb2dqeHNoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU3MjY3MjQsImV4cCI6MjExMTMwMjcyNH0.5MYngpCkCGSAd5_wf0McTwb7v5Qa6l4PRzBoVLtVfsk';

// Initialize Supabase Client
const db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Load mobile sign-in layout fixes.
const mobileStylesheet = document.createElement("link");
mobileStylesheet.rel = "stylesheet";
mobileStylesheet.href = new URL("./mobile.css", document.currentScript.src).href;
document.head.appendChild(mobileStylesheet);

