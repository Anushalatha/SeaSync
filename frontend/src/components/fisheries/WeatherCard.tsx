import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navigation, MapPin, Thermometer, Wind, Waves, AlertTriangle } from "lucide-react";

const weatherData = {
  location: "Kerala Coast",
  temperature: 28.5,
  windSpeed: 12,
  windDirection: "SW",
  tideLevel: "High",
  nextTide: "Low at 2:30 PM",
  visibility: "Good",
  alerts: [
    {
      type: "Strong Wind Alert", 
      severity: "Medium",
      message: "Wind speed expected to reach 25 knots",
      time: "Next 3 hours"
    }
  ]
};

export const WeatherCard = () => {
  return (
    <Card className="shadow-wave bg-gradient-to-br from-accent/10 to-accent/5">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Navigation className="h-5 w-5 text-accent" />
          <span>Fishermen's Weather</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">{weatherData.location}</span>
          </div>
          <Badge variant="secondary" className="bg-success text-success-foreground">Live</Badge>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-2">
            <Thermometer className="h-4 w-4 text-accent" />
            <div>
              <p className="text-lg font-bold">{weatherData.temperature}°C</p>
              <p className="text-xs text-muted-foreground">Sea Temp</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Wind className="h-4 w-4 text-primary" />
            <div>
              <p className="text-lg font-bold">{weatherData.windSpeed} knots</p>
              <p className="text-xs text-muted-foreground">{weatherData.windDirection}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Waves className="h-4 w-4 text-accent" />
            <span className="text-sm">Tide: {weatherData.tideLevel}</span>
          </div>
          <span className="text-xs text-muted-foreground">{weatherData.nextTide}</span>
        </div>

        {weatherData.alerts.map((alert, index) => (
          <div key={index} className="p-3 bg-warning/20 rounded-lg border border-warning/30">
            <div className="flex items-center space-x-2 mb-1">
              <AlertTriangle className="h-4 w-4 text-warning" />
              <span className="text-sm font-semibold text-warning">{alert.type}</span>
            </div>
            <p className="text-sm text-muted-foreground">{alert.message}</p>
            <p className="text-xs text-muted-foreground">{alert.time}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};