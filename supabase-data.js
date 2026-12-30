// Loads the component text from Supabase. If that fails, the page keeps the
// built-in data from component-data.js. Pictures and symbols stay in script.js.
// The publishable key is meant to be public: the table is read-only for visitors.
const SUPABASE_URL = "https://eysjbsxbpvguokgncgbt.supabase.co";
const SUPABASE_KEY = "sb_publishable_ZtTGqH2rhKqoC5XkUbqrXA_dF99e8Uu";

// The database stores category names; the page uses short keys for filters and colours.
function categoryKey(label) {
  const found = Object.keys(C).find(k => C[k] === label);
  if (found) return found;
  const key = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  C[key] = label;
  return key;
}

async function loadFromSupabase() {
  const columns = "id,component,category,what_it_does,what_to_check,esp32_iot_use";
  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/components?select=${columns}&order=id`, {
      headers: { apikey: SUPABASE_KEY },
      signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const rows = await response.json();
    if (!rows.length) throw new Error("no rows returned");

    COMPONENTS.splice(0, COMPONENTS.length, ...rows.map(row => ({
      id: row.id,
      name: row.component,
      category: categoryKey(row.category),
      job: row.what_it_does,
      check: row.what_to_check,
      esp32Use: row.esp32_iot_use
    })));
    chips();
    render();
  } catch (error) {
    console.warn("Using built-in data:", error);
  }
}

loadFromSupabase();
