import { DISPLAY_CURRENCIES } from "../../pricing/currency";

type ProviderResponse = {
  result?: string;
  base_code?: string;
  rates?: Record<string, unknown>;
  conversion_rates?: Record<string, unknown>;
  time_last_update_unix?: number;
};

export async function GET() {
  // Add EXCHANGE_RATE_API_KEY to .env.local to switch to the authenticated API.
  // Replace this provider request here if you later use a different rates API.
  const apiKey = process.env.EXCHANGE_RATE_API_KEY;
  const authenticated = Boolean(apiKey);
  const url = authenticated
    ? "https://v6.exchangerate-api.com/v6/latest/USD"
    : "https://open.er-api.com/v6/latest/USD";

  try {
    const response = await fetch(url, {
      headers: authenticated ? { Authorization: `Bearer ${apiKey}` } : undefined,
      next: { revalidate: 60 * 60 },
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) throw new Error("Rate provider unavailable");

    const data = await response.json() as ProviderResponse;
    const providerRates = authenticated ? data.conversion_rates : data.rates;
    if (data.result !== "success" || data.base_code !== "USD" || !providerRates) {
      throw new Error("Invalid rate response");
    }

    const rates: Record<string, number> = { USD: 1 };
    for (const code of DISPLAY_CURRENCIES) {
      if (code === "USD") continue;
      const rate = providerRates[code];
      if (typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0) {
        throw new Error("Missing currency rate");
      }
      rates[code] = rate;
    }

    const updatedAt = typeof data.time_last_update_unix === "number" && Number.isFinite(data.time_last_update_unix)
      ? new Date(data.time_last_update_unix * 1000).toISOString()
      : null;

    return Response.json({ base: "USD", rates, updatedAt, source: authenticated ? "authenticated" : "open" }, {
      headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=3600" }
    });
  } catch {
    return Response.json({ error: "Exchange rates are temporarily unavailable" }, { status: 503 });
  }
}
