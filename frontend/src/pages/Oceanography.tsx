import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Download,
  Share,
  Activity,
  Waves,
  Eye,
  BarChart3
} from "lucide-react";

const Oceanography = () => {
  const alerts = [
    {
      id: 1,
      type: "Coral Bleaching",
      severity: "High",
      location: "Andaman Region",
      description: "Temperature anomaly detected in coral reef areas",
      timestamp: "2 hours ago"
    },
    {
      id: 2, 
      type: "Algal Bloom",
      severity: "Medium",
      location: "Arabian Sea",
      description: "Unusual phytoplankton concentration observed",
      timestamp: "6 hours ago"
    }
  ];

  const temperatureData = [
    { region: "Bay of Bengal", current: 29.2, change: +1.5, trend: "up" },
    { region: "Arabian Sea", current: 28.8, change: +0.8, trend: "up" },
    { region: "Andaman Sea", current: 30.1, change: +2.1, trend: "up" },
    { region: "Lakshadweep", current: 27.9, change: -0.3, trend: "down" }
  ];

  const pollutionHotspots = [
    { location: "Mumbai Coast", type: "Plastic", severity: "Critical", concentration: "High" },
    { location: "Chennai Port", type: "Oil Spill", severity: "Medium", concentration: "Moderate" },
    { location: "Kochi Backwaters", type: "Chemical", severity: "Low", concentration: "Low" }
  ];

  return (
    <div className="min-h-screen bg-gradient-surface p-6">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Oceanography Dashboard</h1>
          <p className="text-muted-foreground">Real-time ocean monitoring and environmental data</p>
        </div>

        {/* Top Filters */}
        <Card className="mb-6 shadow-wave">
          <CardContent className="p-4">
            <div className="flex flex-wrap gap-4 items-center">
              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium">Region:</label>
                <Select>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="All Regions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bay-bengal">Bay of Bengal</SelectItem>
                    <SelectItem value="arabian-sea">Arabian Sea</SelectItem>
                    <SelectItem value="andaman">Andaman Sea</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium">Time Range:</label>
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="24 Hours" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="24h">24 Hours</SelectItem>
                    <SelectItem value="7d">7 Days</SelectItem>
                    <SelectItem value="30d">30 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <label className="text-sm font-medium">Data Source:</label>
                <Select>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="All Sources" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="incois">INCOIS</SelectItem>
                    <SelectItem value="noaa">NOAA</SelectItem>
                    <SelectItem value="openweather">OpenWeather</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="bg-gradient-coral hover:opacity-90">
                Update Data
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Visualizations */}
          <div className="lg:col-span-2 space-y-6">
            {/* Temperature Trends */}
            <Card className="shadow-ocean">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Thermometer className="h-5 w-5 text-accent" />
                  <span>Sea Surface Temperature</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {temperatureData.map((region, index) => {
                    const TrendIcon = region.trend === "up" ? TrendingUp : TrendingDown;
                    return (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Waves className="h-5 w-5 text-accent" />
                          <div>
                            <p className="font-medium">{region.region}</p>
                            <p className="text-sm text-muted-foreground">Current Temperature</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center space-x-2">
                            <span className="text-2xl font-bold">{region.current}°C</span>
                            <Badge className={`${region.trend === "up" ? "bg-warning text-warning-foreground" : "bg-success text-success-foreground"} flex items-center space-x-1`}>
                              <TrendIcon className="h-3 w-3" />
                              <span>{Math.abs(region.change)}°C</span>
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">24h change</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* pH and Oxygen Levels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="shadow-wave">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Droplets className="h-5 w-5 text-primary" />
                    <span>pH Levels</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Average pH</span>
                      <span className="text-2xl font-bold">8.1</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-accent h-2 rounded-full w-4/5"></div>
                    </div>
                    <p className="text-xs text-muted-foreground">Normal range: 7.8 - 8.3</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-wave">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="h-5 w-5 text-success" />
                    <span>Oxygen Levels</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Dissolved O₂</span>
                      <span className="text-2xl font-bold">6.8 mg/L</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-success h-2 rounded-full w-3/4"></div>
                    </div>
                    <p className="text-xs text-muted-foreground">Healthy level: {'>'}6.0 mg/L</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Pollution Heatmap */}
            <Card className="shadow-ocean">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Eye className="h-5 w-5 text-warning" />
                  <span>Pollution Hotspots</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pollutionHotspots.map((hotspot, index) => {
                    const getSeverityColor = (severity: string) => {
                      switch(severity.toLowerCase()) {
                        case 'critical': return 'bg-destructive text-destructive-foreground';
                        case 'medium': return 'bg-warning text-warning-foreground';
                        case 'low': return 'bg-success text-success-foreground';
                        default: return 'bg-secondary text-secondary-foreground';
                      }
                    };

                    return (
                      <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <AlertTriangle className={`h-5 w-5 ${
                            hotspot.severity === 'Critical' ? 'text-destructive' :
                            hotspot.severity === 'Medium' ? 'text-warning' : 'text-success'
                          }`} />
                          <div>
                            <p className="font-medium">{hotspot.location}</p>
                            <p className="text-sm text-muted-foreground">{hotspot.type} contamination</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getSeverityColor(hotspot.severity)}>
                            {hotspot.severity}
                          </Badge>
                          <Badge variant="outline">
                            {hotspot.concentration}
                          </Badge>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Alert Box */}
            <Card className="shadow-wave border-l-4 border-l-warning">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-warning">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Active Alerts</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {alerts.map((alert) => (
                    <div key={alert.id} className="p-3 bg-warning/10 rounded-lg border border-warning/20">
                      <div className="flex items-center justify-between mb-2">
                        <Badge className="bg-warning text-warning-foreground">
                          {alert.severity}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
                      </div>
                      <h4 className="font-semibold text-sm">{alert.type}</h4>
                      <p className="text-sm text-muted-foreground mb-1">{alert.location}</p>
                      <p className="text-xs text-muted-foreground">{alert.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Data Export */}
            <Card className="shadow-wave">
              <CardHeader>
                <CardTitle>Data Access</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Download className="h-4 w-4 mr-2" />
                  Download Data (CSV)
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Share className="h-4 w-4 mr-2" />
                  Share API Endpoint
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
              </CardContent>
            </Card>

            {/* Data Sources */}
            <Card className="shadow-wave bg-gradient-to-br from-accent/10 to-accent/5">
              <CardHeader>
                <CardTitle className="text-lg">Data Sources</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">INCOIS</span>
                    <Badge variant="secondary" className="bg-success text-success-foreground">Live</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">NOAA</span>
                    <Badge variant="secondary" className="bg-success text-success-foreground">Live</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">OpenWeather</span>
                    <Badge variant="secondary" className="bg-success text-success-foreground">Live</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Satellites</span>
                    <Badge variant="secondary">Hourly</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Metrics */}
            <Card className="shadow-wave">
              <CardHeader>
                <CardTitle className="text-lg">Quick Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Data Points Today</span>
                    <span className="font-bold">12,847</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Sensors Online</span>
                    <span className="font-bold text-success">156/160</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">API Calls</span>
                    <span className="font-bold">2,341</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Last Update</span>
                    <span className="text-sm text-accent">2 min ago</span>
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

export default Oceanography;