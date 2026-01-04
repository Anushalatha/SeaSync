import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  TreePine, Eye, ThumbsUp, ThumbsDown, MapPin, Calendar, 
  User, Star, Image
} from "lucide-react";

const sightings = [
  {
    id: "BD-001",
    species: "Blue Whale",
    scientificName: "Balaenoptera musculus",
    location: "Arabian Sea, 50km off Mumbai",
    reporter: "Dr. Sarah Johnson",
    date: "2024-10-15",
    status: "Verified",
    confidence: 95,
    votes: { upvotes: 12, downvotes: 0 },
    image: true,
    dnaBarcode: true,
    description: "Massive blue whale spotted during research expedition"
  },
  {
    id: "BD-002", 
    species: "Manta Ray",
    scientificName: "Mobula birostris",
    location: "Maldives, North Malé Atoll",
    reporter: "Tourist Group Alpha",
    date: "2024-10-14",
    status: "Pending",
    confidence: 87,
    votes: { upvotes: 8, downvotes: 1 },
    image: true,
    dnaBarcode: false,
    description: "Large manta ray observed feeding near surface"
  },
  {
    id: "BD-003",
    species: "Green Sea Turtle",
    scientificName: "Chelonia mydas",
    location: "Goa, Anjuna Beach",
    reporter: "Local Fisherman Kumar",
    date: "2024-10-13",
    status: "Verified",
    confidence: 92,
    votes: { upvotes: 15, downvotes: 2 },
    image: true,
    dnaBarcode: true,
    description: "Nesting turtle spotted during early morning patrol"
  }
];

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case 'verified': return 'bg-success text-success-foreground';
    case 'pending': return 'bg-warning text-warning-foreground';
    case 'flagged': return 'bg-destructive text-destructive-foreground';
    default: return 'bg-secondary text-secondary-foreground';
  }
};

interface SightingsTableProps {
  onSightingSelect: (sighting: any) => void;
}

export const SightingsTable = ({ onSightingSelect }: SightingsTableProps) => {
  return (
    <Card className="shadow-ocean">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Eye className="h-5 w-5" />
            <span>Recent Sightings</span>
          </div>
          <Button variant="outline" size="sm">
            <MapPin className="h-4 w-4 mr-2" />
            Map View
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sightings.map((sighting) => (
            <div 
              key={sighting.id}
              className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-smooth cursor-pointer"
              onClick={() => onSightingSelect(sighting)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <TreePine className="h-8 w-8 text-success" />
                    {sighting.image && (
                      <Image className="absolute -top-1 -right-1 h-4 w-4 text-accent" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">{sighting.species}</h4>
                    <p className="text-sm italic text-muted-foreground">{sighting.scientificName}</p>
                    <p className="text-sm text-muted-foreground">{sighting.id}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2">
                  <Badge className={getStatusColor(sighting.status)}>
                    {sighting.status}
                  </Badge>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-warning fill-warning" />
                    <span className="text-sm">{sighting.confidence}%</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{sighting.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(sighting.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <User className="h-4 w-4" />
                  <span>Reported by: {sighting.reporter}</span>
                </div>
                <p className="text-muted-foreground">{sighting.description}</p>
                
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center space-x-3">
                    {sighting.dnaBarcode && (
                      <Badge variant="outline" className="bg-accent/20 text-accent border-accent/30">
                        DNA Verified
                      </Badge>
                    )}
                    {sighting.image && (
                      <Badge variant="outline">
                        Photo Available
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" className="text-success">
                      <ThumbsUp className="h-4 w-4 mr-1" />
                      {sighting.votes.upvotes}
                    </Button>
                    <Button variant="ghost" size="sm" className="text-muted-foreground">
                      <ThumbsDown className="h-4 w-4 mr-1" />
                      {sighting.votes.downvotes}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};