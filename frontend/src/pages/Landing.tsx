import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import LiveStats from "@/components/LiveStats";
import { 
  Search, 
  LifeBuoy, 
  Waves, 
  Shield, 
  Database, 
  Users,
  ArrowRight,
  Play,
  Globe,
  Zap,
  Thermometer,
  Fish,
  TreePine
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSpeciesInfo, getDatasetInfo } from "@/lib/ai";

const Landing = () => {
  const [query, setQuery] = useState("");
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setAiResult(null);
    
    const searchQuery = query.trim().toLowerCase();
    
    // Determine if it's a species or dataset query
    const isSpeciesQuery = searchQuery.includes('species') || 
                          searchQuery.includes('fish') || 
                          searchQuery.includes('whale') || 
                          searchQuery.includes('dolphin') || 
                          searchQuery.includes('turtle') || 
                          searchQuery.includes('shark') || 
                          searchQuery.includes('coral') ||
                          searchQuery.includes('marine') ||
                          searchQuery.includes('sea') ||
                          searchQuery.includes('ocean');
    
    const isDatasetQuery = searchQuery.includes('dataset') || 
                          searchQuery.includes('data') || 
                          searchQuery.includes('api') || 
                          searchQuery.includes('download') ||
                          searchQuery.includes('temperature') ||
                          searchQuery.includes('salinity') ||
                          searchQuery.includes('fisheries') ||
                          searchQuery.includes('biodiversity');
    
    let text: string;
    if (isDatasetQuery) {
      text = await getDatasetInfo(query.trim());
    } else {
      text = await getSpeciesInfo(query.trim());
    }
    
    setAiResult(text);
    setLoading(false);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-ocean py-24 px-4">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="container mx-auto relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="h-20 w-20 bg-primary-foreground/20 rounded-full flex items-center justify-center animate-ripple">
                  <Waves className="h-10 w-10 text-primary-foreground animate-wave" />
                </div>
                <div className="absolute -inset-2 bg-primary-foreground/10 rounded-full animate-pulse"></div>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
              AI-Driven Unified
              <br />
              <span className="bg-gradient-to-r from-accent to-success bg-clip-text text-transparent">
                Marine Data Platform
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-primary-foreground/80 mb-8 leading-relaxed">
              Revolutionizing marine conservation through intelligent data integration, 
              real-time rescue coordination, and collaborative research.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-accent transition-colors" />
                <Input
                  type="search"
                  placeholder="Search species, region, or dataset..."
                  className="h-14 pl-12 pr-32 text-lg bg-card/90 backdrop-blur border-0 shadow-depth"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") handleSearch(); }}
                />
                <Button 
                  size="lg" 
                  className="absolute right-2 top-2 bg-gradient-coral hover:opacity-90 transition-smooth"
                  onClick={handleSearch}
                >
                  {loading ? "Searching..." : "Search"}
                </Button>
              </div>
            </div>

            {aiResult && (
              <div className="max-w-2xl mx-auto mb-8">
                <Card className="shadow-wave">
                  <CardContent className="p-4 text-left whitespace-pre-wrap text-sm leading-6">
                    {aiResult}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="flex justify-center items-center">
              <Button 
                size="lg" 
                className="bg-gradient-coral hover:opacity-90 shadow-wave transition-wave text-lg px-8 py-4 h-auto"
                onClick={() => navigate("/rescue")}
              >
                <LifeBuoy className="mr-2 h-5 w-5" />
                Report Rescue Case
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 opacity-20 animate-float">
          <Shield className="h-12 w-12 text-primary-foreground" />
        </div>
        <div className="absolute bottom-32 right-10 opacity-20 animate-float" style={{ animationDelay: "1s" }}>
          <Database className="h-16 w-16 text-primary-foreground" />
        </div>
        <div className="absolute top-1/2 left-20 opacity-20 animate-float" style={{ animationDelay: "2s" }}>
          <Globe className="h-10 w-10 text-primary-foreground" />
        </div>
      </section>

      {/* Live Snapshot Section */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Zap className="h-6 w-6 text-accent animate-pulse" />
              <span className="text-sm font-semibold text-accent uppercase tracking-wide">
                Live Marine Intelligence
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Real-Time Ocean Monitoring
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Stay connected with live data from rescue operations, oceanographic sensors, 
              and marine biodiversity tracking across global waters.
            </p>
          </div>
          
          <LiveStats />
        </div>
      </section>

      {/* Features Preview */}
      <section className="py-16 px-4 bg-gradient-surface">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Marine Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From emergency response to scientific research, our platform integrates 
              multiple marine data sources into one powerful ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Rescue Network",
                description: "Real-time coordination for marine rescue operations with AI-powered species identification",
                icon: LifeBuoy,
                gradient: "bg-gradient-to-br from-warning/10 to-warning/5",
                iconColor: "text-warning"
              },
              {
                title: "Oceanography Data",
                description: "Live ocean conditions, temperature monitoring, and pollution tracking",
                icon: Thermometer,
                gradient: "bg-gradient-to-br from-accent/10 to-accent/5",
                iconColor: "text-accent"
              },
              {
                title: "Fisheries Intelligence", 
                description: "Stock monitoring, sustainable fishing zones, and catch predictions",
                icon: Fish,
                gradient: "bg-gradient-to-br from-primary/10 to-primary/5",
                iconColor: "text-primary"
              },
              {
                title: "Biodiversity Tracking",
                description: "Crowdsourced species sightings with community verification system",
                icon: TreePine,
                gradient: "bg-gradient-to-br from-success/10 to-success/5",
                iconColor: "text-success"
              },
              {
                title: "Research API",
                description: "Open access to marine datasets for scientists and researchers",
                icon: Database,
                gradient: "bg-gradient-to-br from-secondary/20 to-secondary/5",
                iconColor: "text-foreground"
              },
              {
                title: "Community Platform",
                description: "Connect with marine professionals, volunteers, and conservation experts",
                icon: Users,
                gradient: "bg-gradient-to-br from-accent/10 to-accent/5",
                iconColor: "text-accent"
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index} 
                  className={`${feature.gradient} border-0 shadow-wave hover:shadow-ocean transition-wave group cursor-pointer`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="h-12 w-12 rounded-lg bg-card shadow-wave flex items-center justify-center group-hover:scale-110 transition-smooth">
                        <Icon className={`h-6 w-6 ${feature.iconColor}`} />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {feature.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;