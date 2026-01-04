import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FisheriesFilters } from "@/components/fisheries/FisheriesFilters";
import { StockChart } from "@/components/fisheries/StockChart";
import { WeatherCard } from "@/components/fisheries/WeatherCard";
import { 
  TrendingUp, Calendar, MapPin, Fish, Navigation, 
  CheckCircle
} from "lucide-react";

const predictions = [
  {
    month: "Oct 2024",
    species: "Tuna",
    abundance: "High",
    confidence: 92,
    recommendation: "Optimal fishing season"
  },
  {
    month: "Nov 2024", 
    species: "Sardines",
    abundance: "Medium",
    confidence: 87,
    recommendation: "Monitor catch limits"
  },
  {
    month: "Dec 2024",
    species: "Mackerel", 
    abundance: "Low",
    confidence: 94,
    recommendation: "Reduce fishing activity"
  }
];

const safeSpecies = [
  { name: "Sardines", season: "Oct-Mar", status: "Recommended" },
  { name: "Anchovies", season: "Nov-Feb", status: "Recommended" },
  { name: "Tuna", season: "Year-round", status: "Monitor limits" },
  { name: "King Fish", season: "Sep-Jan", status: "Restricted" }
];

const Fisheries = () => {
  return (
    <div className="min-h-screen bg-gradient-surface p-6">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Fisheries Intelligence Dashboard</h1>
          <p className="text-muted-foreground">AI-powered stock monitoring and fishing guidance</p>
        </div>

        <div className="mb-6">
          <FisheriesFilters />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Visualizations */}
          <div className="lg:col-span-2 space-y-6">
            <StockChart />
            
            {/* AI Predictions */}
            <Card className="shadow-ocean">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-success" />
                  <span>AI Stock Abundance Forecast (Next 6 Months)</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {predictions.map((prediction, index) => {
                    const getAbundanceColor = (abundance: string) => {
                      switch(abundance.toLowerCase()) {
                        case 'high': return 'bg-success text-success-foreground';
                        case 'medium': return 'bg-warning text-warning-foreground';
                        case 'low': return 'bg-destructive text-destructive-foreground';
                        default: return 'bg-secondary text-secondary-foreground';
                      }
                    };

                    return (
                      <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Calendar className="h-5 w-5 text-accent" />
                          <div>
                            <p className="font-semibold">{prediction.month} - {prediction.species}</p>
                            <p className="text-sm text-muted-foreground">{prediction.recommendation}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getAbundanceColor(prediction.abundance)}>
                            {prediction.abundance}
                          </Badge>
                          <Badge variant="outline">
                            {prediction.confidence}% confidence
                          </Badge>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Safe Fishing Zones Map */}
            <Card className="shadow-ocean">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-accent" />
                  <span>Safe Fishing Zones</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-br from-accent/20 to-primary/10 rounded-lg flex items-center justify-center border-2 border-dashed border-muted-foreground/30">
                  <div className="text-center space-y-2">
                    <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
                    <p className="text-muted-foreground">Interactive map with safe fishing zones</p>
                    <p className="text-sm text-muted-foreground">Real-time zone updates based on stock data</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            <WeatherCard />

            {/* Catch Guidelines */}
            <Card className="shadow-wave">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-success" />
                  <span>Catch Guidelines</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Safe species to fish this season:</p>
                <div className="space-y-3">
                  {safeSpecies.map((species, index) => {
                    const getStatusColor = (status: string) => {
                      switch(status.toLowerCase()) {
                        case 'recommended': return 'bg-success text-success-foreground';
                        case 'monitor limits': return 'bg-warning text-warning-foreground';
                        case 'restricted': return 'bg-destructive text-destructive-foreground';
                        default: return 'bg-secondary text-secondary-foreground';
                      }
                    };

                    return (
                      <div key={index} className="flex items-center justify-between p-2 border border-border rounded">
                        <div>
                          <p className="font-medium text-sm">{species.name}</p>
                          <p className="text-xs text-muted-foreground">{species.season}</p>
                        </div>
                        <Badge className={getStatusColor(species.status)} variant="secondary">
                          {species.status}
                        </Badge>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-wave">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Fish className="h-4 w-4 mr-2" />
                  Report Catch Data
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MapPin className="h-4 w-4 mr-2" />
                  Find Safe Zones
                </Button>
                <Button className="w-full bg-gradient-coral hover:opacity-90">
                  <Navigation className="h-4 w-4 mr-2" />
                  Navigation Assistant
                </Button>
              </CardContent>
            </Card>

            {/* Stats Summary */}
            <Card className="shadow-wave bg-gradient-to-br from-primary/10 to-primary/5">
              <CardHeader>
                <CardTitle className="text-lg">Today's Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Active Vessels</span>
                    <Badge variant="secondary">247</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Reports Filed</span>
                    <Badge variant="secondary">89</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Safe Zones</span>
                    <Badge className="bg-success text-success-foreground">12</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Fisheries;