import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, MapPin, Clock, Users } from "lucide-react";

const rescueCases = [
  {
    id: "RC-001",
    species: "Whale Shark",
    severity: "High",
    location: "Bay of Bengal, 15.2km from coast",
    reportedBy: "Fisherman Kumar",
    status: "Active",
    timestamp: "2 hours ago",
    volunteers: 8,
    description: "Large whale shark caught in fishing net, showing distress signs"
  },
  {
    id: "RC-002", 
    species: "Sea Turtle",
    severity: "Medium",
    location: "Goa Coast, Anjuna Beach",
    reportedBy: "Tourist Sarah M.",
    status: "Team Assigned",
    timestamp: "4 hours ago", 
    volunteers: 3,
    description: "Injured sea turtle found on beach with plastic debris"
  },
  {
    id: "RC-003",
    species: "Dolphin Pod",
    severity: "Critical",
    location: "Kerala Backwaters",
    reportedBy: "Local Authority",
    status: "Rescue In Progress",
    timestamp: "6 hours ago",
    volunteers: 15,
    description: "Pod of dolphins stranded in shallow water during low tide"
  }
];

const getSeverityColor = (severity: string) => {
  switch (severity.toLowerCase()) {
    case 'critical': return 'bg-destructive text-destructive-foreground';
    case 'high': return 'bg-warning text-warning-foreground';
    case 'medium': return 'bg-accent text-accent-foreground';
    default: return 'bg-secondary text-secondary-foreground';
  }
};

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'rescue in progress': return 'bg-success text-success-foreground';
    case 'team assigned': return 'bg-accent text-accent-foreground';
    case 'active': return 'bg-warning text-warning-foreground';
    default: return 'bg-secondary text-secondary-foreground';
  }
};

interface RescueCaseListProps {
  onCaseSelect: (case_: any) => void;
}

export const RescueCaseList = ({ onCaseSelect }: RescueCaseListProps) => {
  return (
    <Card className="shadow-wave">
      <CardHeader>
        <CardTitle>Active Rescue Cases</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {rescueCases.map((case_) => (
            <div 
              key={case_.id}
              className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-smooth cursor-pointer"
              onClick={() => onCaseSelect(case_)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className={`h-5 w-5 ${
                    case_.severity === 'Critical' ? 'text-destructive' :
                    case_.severity === 'High' ? 'text-warning' : 'text-accent'
                  }`} />
                  <div>
                    <h4 className="font-semibold">{case_.species}</h4>
                    <p className="text-sm text-muted-foreground">{case_.id}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <Badge className={getSeverityColor(case_.severity)}>
                    {case_.severity}
                  </Badge>
                  <Badge variant="outline" className={getStatusColor(case_.status)}>
                    {case_.status}
                  </Badge>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{case_.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{case_.timestamp}</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{case_.volunteers} volunteers assigned</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};