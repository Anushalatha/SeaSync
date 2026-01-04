import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BiodiversityFilters } from "@/components/biodiversity/BiodiversityFilters";
import { SightingsTable } from "@/components/biodiversity/SightingsTable";
import { 
  TreePine, Camera, MapPin, ThumbsUp, Flag, FileText, 
  CheckCircle, Image
} from "lucide-react";

const researchPapers = [
  {
    title: "Marine Biodiversity Patterns in the Indian Ocean",
    authors: "Smith, J. et al.",
    journal: "Marine Biology Research",
    year: "2024",
    relevance: "High"
  },
  {
    title: "Climate Impact on Coral Reef Ecosystems", 
    authors: "Davis, M. & Kumar, R.",
    journal: "Nature Climate Change",
    year: "2023", 
    relevance: "Medium"
  }
];

const Biodiversity = () => {
  const [selectedSighting, setSelectedSighting] = useState<any>(null);

  return (
    <div className="min-h-screen bg-gradient-surface p-6">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Marine Biodiversity Hub</h1>
          <p className="text-muted-foreground">Crowdsourced species tracking and community verification</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Filters */}
          <div className="lg:col-span-1">
            <BiodiversityFilters />
            
            {/* Submit New Sighting */}
            <Card className="shadow-wave mt-6">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Camera className="h-5 w-5" />
                  <span>Report Sighting</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Species Name</label>
                  <Input placeholder="e.g., Blue Whale" />
                </div>
                
                <div>
                  <label className="text-sm font-medium mb-2 block">Location</label>
                  <Input placeholder="Coordinates or description" />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Date & Time</label>
                  <Input type="datetime-local" />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Description</label>
                  <Textarea 
                    placeholder="Describe your sighting..."
                    className="min-h-[60px]"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Photo/Video</label>
                  <Button variant="outline" className="w-full">
                    <Camera className="h-4 w-4 mr-2" />
                    Upload Media
                  </Button>
                </div>

                <Button className="w-full bg-gradient-coral hover:opacity-90">
                  Submit Sighting
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content - Sightings Table */}
          <div className="lg:col-span-2">
            <SightingsTable onSightingSelect={setSelectedSighting} />
          </div>

          {/* Right Sidebar - Species Profile & Research */}
          <div className="lg:col-span-1 space-y-6">
            {selectedSighting && (
              <Card className="shadow-wave">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TreePine className="h-5 w-5 text-success" />
                    <span>Species Profile</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="aspect-video bg-gradient-to-br from-success/20 to-success/10 rounded-lg flex items-center justify-center">
                      <Image className="h-12 w-12 text-muted-foreground" />
                    </div>
                    
                    <div>
                      <h3 className="font-semibold">{selectedSighting.species}</h3>
                      <p className="text-sm italic text-muted-foreground">{selectedSighting.scientificName}</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Confidence Score</span>
                        <span className="font-semibold">{selectedSighting.confidence}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-success h-2 rounded-full"
                          style={{ width: `${selectedSighting.confidence}%` }}
                        ></div>
                      </div>
                    </div>

                    <Button variant="outline" className="w-full">
                      <MapPin className="h-4 w-4 mr-2" />
                      View Habitat Map
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Community Verification */}
            <Card className="shadow-wave">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-accent" />
                  <span>Community Verification</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground mb-3">
                  Help verify species sightings and earn community points
                </p>
                
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <ThumbsUp className="h-4 w-4 mr-2 text-success" />
                    Validate Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Flag className="h-4 w-4 mr-2 text-warning" />
                    Flag for Review
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="h-4 w-4 mr-2" />
                    Add Expert Note
                  </Button>
                </div>

                <div className="pt-3 border-t border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Your Score</span>
                    <Badge variant="secondary">1,247 points</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Related Research */}
            <Card className="shadow-wave">
              <CardHeader>
                <CardTitle>Related Research</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {researchPapers.map((paper, index) => (
                    <div key={index} className="p-3 border border-border rounded-lg">
                      <h4 className="font-medium text-sm mb-1">{paper.title}</h4>
                      <p className="text-xs text-muted-foreground mb-2">{paper.authors}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">{paper.journal}, {paper.year}</span>
                        <Badge variant="outline" className="text-xs">
                          {paper.relevance} Relevance
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Biodiversity;