export const DISPLAY_CURRENCIES = ["LKR", "USD", "EUR", "GBP", "JPY", "AUD", "CAD", "NZD"] as const;

export type DisplayCurrency = (typeof DISPLAY_CURRENCIES)[number];

export function isDisplayCurrency(value: string | null): value is DisplayCurrency {
  return DISPLAY_CURRENCIES.some((code) => code === value);
}

export function formatDisplayPrice(amountUsd: number, currency: DisplayCurrency, rate: number, monthlyEquivalent = false) {
  const fractionDigits = currency === "LKR" || currency === "JPY" ? 0 : currency === "USD" && !monthlyEquivalent ? 0 : 2;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits
  }).format(amountUsd * rate);
}
