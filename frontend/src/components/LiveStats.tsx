import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, 
  Users, 
  Thermometer, 
  Fish,
  TrendingUp,
  TrendingDown,
  Activity
} from "lucide-react";

const LiveStats = () => {
  const stats = [
    {
      title: "Current Distress Reports",
      value: "24",
      trend: "+3",
      trendDirection: "up",
      icon: AlertTriangle,
      iconColor: "text-warning",
      bgGradient: "bg-gradient-to-br from-warning/10 to-warning/5"
    },
    {
      title: "Active Rescue Volunteers",
      value: "56",
      trend: "+12",
      trendDirection: "up",
      icon: Users,
      iconColor: "text-success",
      bgGradient: "bg-gradient-to-br from-success/10 to-success/5"
    },
    {
      title: "Ocean Temperature Index",
      value: "28°C",
      trend: "+1.2°C",
      trendDirection: "up",
      icon: Thermometer,
      iconColor: "text-accent",
      bgGradient: "bg-gradient-to-br from-accent/10 to-accent/5"
    },
    {
      title: "Fisheries Stock Status",
      value: "Moderate",
      trend: "-5%",
      trendDirection: "down",
      icon: Fish,
      iconColor: "text-primary",
      bgGradient: "bg-gradient-to-br from-primary/10 to-primary/5"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        const TrendIcon = stat.trendDirection === "up" ? TrendingUp : TrendingDown;
        
        return (
          <Card 
            key={index} 
            className={`${stat.bgGradient} border-0 shadow-wave hover:shadow-ocean transition-wave animate-float group`}
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <Icon className={`h-5 w-5 ${stat.iconColor} group-hover:animate-pulse`} />
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline space-x-2">
                <div className="text-2xl font-bold">{stat.value}</div>
                <Badge 
                  variant={stat.trendDirection === "up" ? "default" : "secondary"}
                  className={`${
                    stat.trendDirection === "up" 
                      ? "bg-success/20 text-success border-success/30" 
                      : "bg-warning/20 text-warning border-warning/30"
                  } flex items-center space-x-1`}
                >
                  <TrendIcon className="h-3 w-3" />
                  <span className="text-xs">{stat.trend}</span>
                </Badge>
              </div>
              <div className="flex items-center space-x-1 mt-2">
                <Activity className="h-3 w-3 text-muted-foreground animate-pulse" />
                <p className="text-xs text-muted-foreground">
                  Live data • Updated now
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default LiveStats;