import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Fish, TrendingUp, TrendingDown, BarChart3 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { fetchForecast, ForecastItem } from "@/lib/fisheriesApi";

function deriveDisplayFromForecast(forecasts: ForecastItem[]) {
  // Map forecast to a simple single-series display (total capture proxy)
  // Take last two points to compute trend; scale to pseudo limits for UI continuity
  if (!forecasts || forecasts.length === 0) return [] as any[];
  const sorted = [...forecasts].sort((a, b) => a.ds.localeCompare(b.ds));
  const last = sorted[sorted.length - 1];
  const prev = sorted[sorted.length - 2] ?? last;
  const changeRatio = prev.yhat ? (last.yhat - prev.yhat) / Math.abs(prev.yhat) : 0;
  const trend = changeRatio >= 0 ? "up" : "down";
  const changePct = `${(changeRatio * 100).toFixed(0)}%`;
  const sustainableLimit = Math.max(last.yhat * 1.2, last.yhat + 1);
  const percentage = Math.min(100, Math.max(0, Math.round((last.yhat / sustainableLimit) * 100)));
  return [
    {
      species: "Total Catch (forecast)",
      currentCatch: Math.round(last.yhat),
      sustainableLimit: Math.round(sustainableLimit),
      percentage,
      trend,
      change: changePct,
    },
  ];
}

export const StockChart = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["fisheries-forecast", { model: "Prophet", type: "total", years: 6 }],
    queryFn: () => fetchForecast({ n_years: 6, model: "Prophet", forecast_type: "total" }),
  });

  // Mock fallback dataset for demo/offline use
  const mockFishingData = [
    {
      species: "Tuna",
      currentCatch: 2400,
      sustainableLimit: 3000,
      percentage: 80,
      trend: "up",
      change: "+15%",
    },
    {
      species: "Sardines",
      currentCatch: 1800,
      sustainableLimit: 2200,
      percentage: 82,
      trend: "up",
      change: "+8%",
    },
    {
      species: "Mackerel",
      currentCatch: 950,
      sustainableLimit: 1000,
      percentage: 95,
      trend: "up",
      change: "+22%",
    },
    {
      species: "Pomfret",
      currentCatch: 450,
      sustainableLimit: 600,
      percentage: 75,
      trend: "down",
      change: "-5%",
    },
  ];

  const computed = deriveDisplayFromForecast(data ?? []);
  const fishingData = computed.length > 0 && !isError ? computed : mockFishingData;
  return (
    <Card className="shadow-ocean">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <BarChart3 className="h-5 w-5 text-accent" />
          <span>Annual Catch vs Sustainable Limits</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading && computed.length === 0 && (
          <div className="text-sm text-muted-foreground">Loading forecast...</div>
        )}
        {isError && computed.length === 0 && (
          <div className="text-sm text-destructive">Failed to load forecast.</div>
        )}
        <div className="space-y-4">
          {fishingData.map((fish, index) => {
            const TrendIcon = fish.trend === "up" ? TrendingUp : TrendingDown;
            const isNearLimit = fish.percentage > 90;
            
            return (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Fish className="h-5 w-5 text-accent" />
                    <div>
                      <p className="font-semibold">{fish.species}</p>
                      <p className="text-sm text-muted-foreground">
                        {fish.currentCatch.toLocaleString()} / {fish.sustainableLimit.toLocaleString()} tons
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={`${fish.trend === "up" ? "bg-success text-success-foreground" : "bg-warning text-warning-foreground"} flex items-center space-x-1`}>
                      <TrendIcon className="h-3 w-3" />
                      <span>{fish.change}</span>
                    </Badge>
                    {isNearLimit && (
                      <Badge className="bg-destructive text-destructive-foreground">
                        Near Limit
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div 
                    className={`h-3 rounded-full ${
                      fish.percentage > 90 ? 'bg-destructive' :
                      fish.percentage > 75 ? 'bg-warning' : 'bg-success'
                    }`}
                    style={{ width: `${fish.percentage}%` }}
                  ></div>
                </div>
                <p className="text-sm text-muted-foreground">
                  {fish.percentage}% of sustainable limit utilized
                </p>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};