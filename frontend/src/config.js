const ENV_API_BASE = import.meta.env.VITE_API_BASE_URL;
const FALLBACK_BASES = ["http://localhost:5001", "http://localhost:5000"];

const uniqueBases = (bases) => [...new Set(bases.filter(Boolean))];

export const API_BASES = uniqueBases([ENV_API_BASE, ...FALLBACK_BASES]);
export const API_BASE = API_BASES[0];

export async function postJsonWithFallback(path, payload) {
  let lastError = null;

  for (const base of API_BASES) {
    try {
      const res = await fetch(`${base}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let data = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (!res.ok) {
        throw new Error(data.error || `Request failed with status ${res.status}`);
      }

      return data;
    } catch (err) {
      lastError = err;
    }
  }

  throw new Error(lastError?.message || "Unable to reach backend API.");
}
