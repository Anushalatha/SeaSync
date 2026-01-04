export type ForecastItem = {
  ds: string;
  yhat: number;
  yhat_lower: number | null;
  yhat_upper: number | null;
};

export async function fetchForecast(body: {
  n_years: number;
  model: "Prophet" | "ARIMA";
  forecast_type: "total" | "species" | "area";
  species_name?: string | null;
  area_name?: string | null;
}): Promise<ForecastItem[]> {
  const base = (import.meta as any).env?.VITE_API_BASE_URL ?? "http://127.0.0.1:8000";
  const res = await fetch(`${base}/forecast`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed with ${res.status}`);
  }
  const data = await res.json();
  return data.forecasts as ForecastItem[];
}


