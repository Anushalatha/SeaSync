from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import numpy as np
import pickle
from statsmodels.tsa.arima.model import ARIMA
from prophet import Prophet
from typing import Optional, List, Dict, Any
import os
import httpx
from dotenv import load_dotenv

# Optional: Import API token provider if available
try:
    from config_agent import get_api_token  # type: ignore
except Exception:  # pragma: no cover - optional dependency
    def get_api_token():  # fallback no-op
        return None


# Initialize FastAPI app
load_dotenv()  # Load variables from backend/.env if present

app = FastAPI(title="Fisheries Forecasting Agent API")

# Allow frontend during local dev (Vite default ports)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Define model file paths (replace with your real paths if different)
TOTAL_CAPTURE_ARIMA_MODEL_PATH = "arima_total_capture_model.pkl"
TOTAL_CAPTURE_PROPHET_MODEL_PATH = "prophet_total_capture_model.pkl"


# Placeholders for loaded models and data
arima_model = None
prophet_model = None
df_capture_quantity: Optional[pd.DataFrame] = None


def load_models() -> None:
    global arima_model, prophet_model, df_capture_quantity
    try:
        # Load trained ARIMA model
        with open(TOTAL_CAPTURE_ARIMA_MODEL_PATH, "rb") as f:
            arima_model = pickle.load(f)
        print("ARIMA model loaded successfully.")

        # Load trained Prophet model
        with open(TOTAL_CAPTURE_PROPHET_MODEL_PATH, "rb") as f:
            prophet_model = pickle.load(f)
        print("Prophet model loaded successfully.")

    except FileNotFoundError as e:
        print(f"Warning: model file missing: {e}")
        print("Proceeding without preloaded models. Endpoints that use them will return 500 until provided.")
    except Exception as e:
        print(f"An unexpected error occurred during model loading: {e}")

    try:
        # Load the full capture quantity dataset (update path as needed)
        capture_quantity_path = "capture_quantity_joined.csv"
        df = pd.read_csv(capture_quantity_path)
        df.dropna(subset=["PERIOD", "VALUE"], inplace=True)
        df["PERIOD"] = df["PERIOD"].astype(int)
        df["PERIOD"] = pd.to_datetime(df["PERIOD"], format="%Y")
        df.set_index("PERIOD", inplace=True)
        globals()["df_capture_quantity"] = df
        print("Capture quantity data loaded and preprocessed.")
    except FileNotFoundError as e:
        print(f"Warning: data file missing: {e}")
        print("Place the 'capture_quantity_joined.csv' next to this script or update the path.")
    except Exception as e:
        print(f"An unexpected error occurred loading data: {e}")


@app.on_event("startup")
async def startup_event():
    load_models()
    token = get_api_token()
    if token:
        print("Config agent token available.")
    if os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY"):
        print("Gemini API key loaded for AI proxy.")
    else:
        print("Warning: GEMINI_API_KEY not set. /ai/species-info will return 500.")


class ForecastRequest(BaseModel):
    n_years: int = 10
    model: str = "Prophet"  # "ARIMA" or "Prophet"
    forecast_type: str = "total"  # "total", "species", "area"
    species_name: Optional[str] = None
    area_name: Optional[str] = None


class ForecastResponse(BaseModel):
    forecasts: List[Dict[str, Any]]
    message: str = "Forecast generated successfully"


@app.get("/")
async def read_root():
    return {"message": "Fisheries Forecasting Agent API is running."}


@app.post("/forecast", response_model=ForecastResponse)
async def get_forecast(request: ForecastRequest):
    if request.model not in ["ARIMA", "Prophet"]:
        raise HTTPException(status_code=400, detail="Invalid model specified. Choose 'ARIMA' or 'Prophet'.")

    if request.forecast_type not in ["total", "species", "area"]:
        raise HTTPException(status_code=400, detail="Invalid forecast type. Choose 'total', 'species', or 'area'.")

    model_to_use = None
    data_for_forecast: Any = None

    # Helper to ensure data exists
    def ensure_data_loaded():
        if globals().get("df_capture_quantity") is None:
            raise HTTPException(status_code=500, detail="Historical data not loaded. Provide 'capture_quantity_joined.csv'.")

    if request.forecast_type == "total":
        ensure_data_loaded()
        total_series = df_capture_quantity.groupby("PERIOD")["VALUE"].sum()
        if request.model == "ARIMA":
            if arima_model is not None:
                model_to_use = arima_model
            else:
                # Fallback: fit a simple ARIMA quickly on the fly
                try:
                    model_to_use = ARIMA(total_series, order=(1, 1, 1)).fit()
                except Exception as e:
                    raise HTTPException(status_code=500, detail=f"Could not fit fallback ARIMA: {e}")
            last_train_date = total_series.index.max()
            future_dates = pd.date_range(start=last_train_date + pd.DateOffset(years=1), periods=request.n_years, freq="YS")
            data_for_forecast = {"future_dates": future_dates}
        else:  # Prophet
            if prophet_model is not None:
                model_to_use = prophet_model
            else:
                # Fallback: fit Prophet on aggregated total series
                try:
                    df_prophet_total = total_series.reset_index().rename(columns={"PERIOD": "ds", "VALUE": "y"})
                    model_to_use = Prophet()
                    model_to_use.fit(df_prophet_total)
                except Exception as e:
                    raise HTTPException(status_code=500, detail=f"Could not fit fallback Prophet: {e}")
            data_for_forecast = model_to_use.make_future_dataframe(periods=request.n_years, freq="YS")

    elif request.forecast_type == "species":
        ensure_data_loaded()
        if not request.species_name:
            raise HTTPException(status_code=400, detail="species_name is required for species forecast.")

        df_species = df_capture_quantity[df_capture_quantity["Common name"] == request.species_name].copy()
        if df_species.empty:
            raise HTTPException(status_code=404, detail=f"No data found for species: {request.species_name}")

        species_series = df_species.groupby("PERIOD")["VALUE"].sum()
        if len(species_series) < 2:
            raise HTTPException(status_code=404, detail=f"Not enough historical data for species: {request.species_name}.")

        if request.model == "Prophet":
            df_prophet = species_series.reset_index().rename(columns={"PERIOD": "ds", "VALUE": "y"})
            model_to_use = Prophet()
            model_to_use.fit(df_prophet)
            data_for_forecast = model_to_use.make_future_dataframe(periods=request.n_years, freq="YS")
        else:  # ARIMA
            try:
                arima_order = (1, 1, 1)
                model_to_use = ARIMA(species_series, order=arima_order).fit()
                last_train_date = species_series.index.max()
                future_dates = pd.date_range(start=last_train_date + pd.DateOffset(years=1), periods=request.n_years, freq="YS")
                data_for_forecast = {"future_dates": future_dates}
            except Exception as e:
                raise HTTPException(status_code=500, detail=f"Error training ARIMA for species {request.species_name}: {e}")

    elif request.forecast_type == "area":
        ensure_data_loaded()
        if not request.area_name:
            raise HTTPException(status_code=400, detail="area_name is required for area forecast.")

        df_area = df_capture_quantity[df_capture_quantity["Area"] == request.area_name].copy()
        if df_area.empty:
            raise HTTPException(status_code=404, detail=f"No data found for area: {request.area_name}")

        area_series = df_area.groupby("PERIOD")["VALUE"].sum()
        if len(area_series) < 2:
            raise HTTPException(status_code=404, detail=f"Not enough historical data for area: {request.area_name}.")

        if request.model == "Prophet":
            df_prophet = area_series.reset_index().rename(columns={"PERIOD": "ds", "VALUE": "y"})
            model_to_use = Prophet()
            model_to_use.fit(df_prophet)
            data_for_forecast = model_to_use.make_future_dataframe(periods=request.n_years, freq="YS")
        else:  # ARIMA
            try:
                arima_order = (1, 1, 1)
                model_to_use = ARIMA(area_series, order=arima_order).fit()
                last_train_date = area_series.index.max()
                future_dates = pd.date_range(start=last_train_date + pd.DateOffset(years=1), periods=request.n_years, freq="YS")
                data_for_forecast = {"future_dates": future_dates}
            except Exception as e:
                raise HTTPException(status_code=500, detail=f"Error training ARIMA for area {request.area_name}: {e}")

    # Make predictions
    try:
        if request.model == "Prophet":
            forecast_df = model_to_use.predict(data_for_forecast)
            forecast_list: List[Dict[str, Any]] = (
                forecast_df[["ds", "yhat", "yhat_lower", "yhat_upper"]]
                .tail(request.n_years)
                .to_dict(orient="records")
            )
            for item in forecast_list:
                # Ensure JSON-serializable date
                if not isinstance(item["ds"], str):
                    item["ds"] = pd.to_datetime(item["ds"]).strftime("%Y-%m-%d")

        else:  # ARIMA
            n_steps = request.n_years
            arima_values = model_to_use.forecast(steps=n_steps)
            future_dates = data_for_forecast["future_dates"]
            forecast_list = []
            for i in range(n_steps):
                forecast_list.append(
                    {
                        "ds": future_dates[i].strftime("%Y-%m-%d"),
                        "yhat": float(arima_values.iloc[i]),
                        "yhat_lower": None,
                        "yhat_upper": None,
                    }
                )

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error during forecasting: {e}")

    return ForecastResponse(forecasts=forecast_list)


# If run directly: uvicorn backend.main:app --reload
if __name__ == "__main__":
    import uvicorn

    print("Starting Fisheries Forecasting Agent API...")
    token = get_api_token()
    if token:
        print("Config agent token fetched successfully.")
    uvicorn.run(app, host="0.0.0.0", port=8000)


# ------------- AI Proxy (Gemini) -------------

class SpeciesQuery(BaseModel):
    query: str

class SpeciesInfo(BaseModel):
    text: str

@app.post("/ai/species-info", response_model=SpeciesInfo)
async def species_info(body: SpeciesQuery):
    query = body.query.strip()
    if not query:
        raise HTTPException(status_code=400, detail="query is required")

    api_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
    if not api_key:
        raise HTTPException(status_code=500, detail="GEMINI_API_KEY not set on server")

    system_prompt = (
        "You are a marine biology assistant. Given a species/common name, return a concise, "
        "judge-friendly brief with: \n- Scientific name\n- Habitat & range\n- Conservation status\n"
        "- Typical threats\n- Immediate rescue guidance if stranded\nKeep it under 120 words."
    )

    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        "gemini-2.0-flash:generateContent?key=" + api_key
    )

    payload = {
        "contents": [
            {"role": "user", "parts": [{"text": f"{system_prompt}\n\nQuery: {query}"}]}
        ]
    }

    try:
        async with httpx.AsyncClient(timeout=20) as client:
            resp = await client.post(url, json=payload)
            resp.raise_for_status()
            data = resp.json()
            text = (
                data.get("candidates", [{}])[0]
                .get("content", {})
                .get("parts", [{}])[0]
                .get("text", "")
            )
            if not text:
                raise ValueError("Empty response from Gemini")
            return SpeciesInfo(text=text)
    except httpx.HTTPStatusError as e:
        raise HTTPException(status_code=e.response.status_code, detail=e.response.text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI error: {e}")


