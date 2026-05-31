// ====== CONFIG ======
const API_BASE = "https://app-empty-unit-93896690.dpl.myneon.app/v1/data";
const API_KEY = "pck_jqtaf62rgr6xwp3hfcz4qefpfk0waq326k1eatgccyqpr"; // Neon publishable key
const STORAGE_KEY = "site_view_tracked_date";

// ====== HELPERS ======

// Get current date in YYYY-MM-DD
function getCurrentDate() {
  return new Date().toISOString().split("T")[0];
}

// Get visitor IP + location
async function getVisitorInfo() {
  try {
    const res = await fetch("https://ipapi.co/json/"); // free IP/location API
    if (!res.ok) throw new Error("Bad response from IP API");

    const data = await res.json();
    return {
      ip: data.ip || "unknown",
      country: data.country_name || "unknown",
      city: data.city || "unknown",
    };
  } catch (err) {
    console.warn("⚠️ Failed to fetch IP/location:", err.message);
    return { ip: "unknown", country: "unknown", city: "unknown" };
  }
}

// Post data to Neon Data API
async function postData(record) {
  try {
    const payload = {
      table: "site_views",
      action: "insert",
      records: [record]
    };

    const res = await fetch(API_BASE, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      console.error("❌ Server error:", await res.text());
      return null;
    }

    return await res.json();
  } catch (err) {
    console.error("❌ Failed to send data to Neon Data API:", err.message);
    return null;
  }
}

// Check if IP has already been tracked today
async function isDuplicate(ip, date) {
  try {
    const query = {
      table: "site_views",
      action: "list",
      filter: { ip: ip, date: date }
    };

    const res = await fetch(`${API_BASE}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify(query)
    });

    if (!res.ok) return false;

    const data = await res.json();
    return data.length > 0;
  } catch (err) {
    console.error("⚠️ Failed to check duplicates:", err.message);
    return false;
  }
}

// ====== MAIN ======
async function trackSiteView() {
  const today = getCurrentDate();

  // Prevent duplicate tracking locally
  const alreadyTracked = localStorage.getItem(STORAGE_KEY);
  if (alreadyTracked === today) {
    console.log("ℹ️ View already tracked locally for today.");
    return;
  }

  try {
    const { ip, country, city } = await getVisitorInfo();

    // Check server-side duplicate
    const duplicate = await isDuplicate(ip, today);
    if (duplicate) {
      console.log("ℹ️ View already tracked today in database.");
      localStorage.setItem(STORAGE_KEY, today);
      return;
    }

    // Insert new record
    const record = { ip, country, city, date: today, type: "daily_view" };
    const result = await postData(record);

    if (result) {
      console.log("✅ Site view tracked successfully:", result);
      localStorage.setItem(STORAGE_KEY, today);
    } else {
      console.warn("⚠️ Tracking failed:", result);
    }
  } catch (err) {
    console.error("❌ Unexpected error:", err.message);
  }
}

// Run on page load
trackSiteView();