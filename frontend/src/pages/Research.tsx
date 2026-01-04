import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Database,
  Code,
  Download,
  FileText,
  Play,
  Copy,
  Search,
  Filter,
  Settings,
  Key,
  BarChart3,
  Globe,
  Layers,
  Activity
} from "lucide-react";

const Research = () => {
  const [apiKey, setApiKey] = useState("");
  const [queryResult, setQueryResult] = useState("");

  const dataCategories = [
    {
      name: "Oceanographic Data",
      description: "Temperature, pH, salinity, and current data from global sensors",
      endpoints: 12,
      records: "2.4M",
      lastUpdated: "Live",
      icon: Layers,
      color: "text-accent"
    },
    {
      name: "Fisheries Data", 
      description: "Catch data, stock assessments, and sustainable fishing zones",
      endpoints: 8,
      records: "856K",
      lastUpdated: "Daily",
      icon: BarChart3,
      color: "text-primary"
    },
    {
      name: "eDNA Sequences",
      description: "Environmental DNA data for species identification and tracking",
      endpoints: 6,
      records: "1.2M",
      lastUpdated: "Weekly",
      icon: Database,
      color: "text-success"
    },
    {
      name: "Rescue Reports",
      description: "Marine rescue case data, species identification, and outcomes",
      endpoints: 4,
      records: "34K",
      lastUpdated: "Live",
      icon: Activity,
      color: "text-warning"
    }
  ];

  const sampleQueries = [
    {
      title: "Get Temperature Data",
      description: "Retrieve sea surface temperature for specific coordinates",
      endpoint: "GET /api/v1/oceanography/temperature",
      query: `{
  location: {
    lat: 15.2993,
    lng: 74.1240
  },
  timeRange: {
    start: "2024-10-01",
    end: "2024-10-15"
  }
}`,
      response: `{
  "data": {
    "location": "Arabian Sea",
    "readings": [
      {
        "timestamp": "2024-10-15T12:00:00Z",
        "temperature": 28.5,
        "depth": 0
      }
    ]
  }
}`
    },
    {
      title: "Species Query",
      description: "Search for biodiversity sightings by species",
      endpoint: "GET /api/v1/biodiversity/species",
      query: `{
  species: "Chelonia mydas",
  location: "Indian Ocean",
  verified: true
}`,
      response: `{
  "data": {
    "species": "Green Sea Turtle",
    "sightings": 247,
    "lastSighting": "2024-10-14T08:30:00Z"
  }
}`
    }
  ];

  const exportFormats = [
    { name: "CSV", description: "Comma-separated values for spreadsheet analysis", size: "Compact" },
    { name: "JSON", description: "Structured data format for web applications", size: "Medium" },
    { name: "NetCDF", description: "Scientific data format for oceanographic analysis", size: "Large" },
    { name: "GraphQL", description: "Flexible query language for complex data relationships", size: "Variable" }
  ];

  return (
    <div className="min-h-screen bg-gradient-surface p-6">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Research & API Access</h1>
          <p className="text-muted-foreground">Comprehensive marine data access for researchers and developers</p>
        </div>

        <Tabs defaultValue="playground" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="playground" className="flex items-center space-x-2">
              <Play className="h-4 w-4" />
              <span>API Playground</span>
            </TabsTrigger>
            <TabsTrigger value="data" className="flex items-center space-x-2">
              <Database className="h-4 w-4" />
              <span>Data Categories</span>
            </TabsTrigger>
            <TabsTrigger value="export" className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Export Options</span>
            </TabsTrigger>
            <TabsTrigger value="docs" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>Documentation</span>
            </TabsTrigger>
          </TabsList>

          {/* API Playground */}
          <TabsContent value="playground" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Query Builder */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="shadow-ocean">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Code className="h-5 w-5 text-accent" />
                      <span>Interactive Query Console</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* API Configuration */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-muted/50 rounded-lg">
                      <div>
                        <label className="text-sm font-medium mb-2 block">API Endpoint</label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select endpoint" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="oceanography">Oceanography API</SelectItem>
                            <SelectItem value="fisheries">Fisheries API</SelectItem>
                            <SelectItem value="biodiversity">Biodiversity API</SelectItem>
                            <SelectItem value="rescue">Rescue Reports API</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Method</label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="GET" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="get">GET</SelectItem>
                            <SelectItem value="post">POST</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Query Editor */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Query Parameters</label>
                      <Textarea 
                        placeholder="Enter your JSON query parameters..."
                        className="min-h-[200px] font-mono text-sm"
                        value={sampleQueries[0].query}
                      />
                    </div>

                    <div className="flex space-x-3">
                      <Button className="bg-gradient-coral hover:opacity-90">
                        <Play className="h-4 w-4 mr-2" />
                        Execute Query
                      </Button>
                      <Button variant="outline">
                        <Copy className="h-4 w-4 mr-2" />
                        Copy as cURL
                      </Button>
                      <Button variant="outline">
                        <Settings className="h-4 w-4 mr-2" />
                        Save Query
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Results */}
                <Card className="shadow-wave">
                  <CardHeader>
                    <CardTitle>Query Results</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/50 rounded-lg p-4">
                      <pre className="text-sm font-mono text-foreground whitespace-pre-wrap">
                        {sampleQueries[0].response}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* API Key */}
                <Card className="shadow-wave">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Key className="h-5 w-5 text-warning" />
                      <span>API Authentication</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">API Key</label>
                      <Input 
                        type="password" 
                        placeholder="Enter your API key..."
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                      />
                    </div>
                    <Button variant="outline" className="w-full">
                      <Key className="h-4 w-4 mr-2" />
                      Generate New Key
                    </Button>
                    <div className="text-xs text-muted-foreground">
                      <p>Rate Limit: 1000 requests/hour</p>
                      <p>Data Access: Full access with key</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Sample Queries */}
                <Card className="shadow-wave">
                  <CardHeader>
                    <CardTitle>Sample Queries</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {sampleQueries.map((query, index) => (
                        <div key={index} className="p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-smooth">
                          <h4 className="font-medium text-sm mb-1">{query.title}</h4>
                          <p className="text-xs text-muted-foreground mb-2">{query.description}</p>
                          <Badge variant="outline" className="text-xs">
                            {query.endpoint.split(' ')[0]}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card className="shadow-wave bg-gradient-to-br from-accent/10 to-accent/5">
                  <CardHeader>
                    <CardTitle className="text-lg">API Usage Today</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Requests Made</span>
                      <Badge variant="secondary">127</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Data Downloaded</span>
                      <Badge variant="secondary">2.4 MB</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Rate Limit</span>
                      <Badge className="bg-success text-success-foreground">87% Available</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Data Categories */}
          <TabsContent value="data" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {dataCategories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <Card key={index} className="shadow-wave hover:shadow-ocean transition-wave">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-3">
                        <Icon className={`h-6 w-6 ${category.color}`} />
                        <span>{category.name}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                      
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-lg font-bold">{category.endpoints}</p>
                          <p className="text-xs text-muted-foreground">Endpoints</p>
                        </div>
                        <div>
                          <p className="text-lg font-bold">{category.records}</p>
                          <p className="text-xs text-muted-foreground">Records</p>
                        </div>
                        <div>
                          <Badge 
                            className={category.lastUpdated === 'Live' ? 'bg-success text-success-foreground' : 'bg-secondary text-secondary-foreground'}
                          >
                            {category.lastUpdated}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <Button variant="outline" className="flex-1">
                          <Globe className="h-4 w-4 mr-2" />
                          Explore
                        </Button>
                        <Button variant="outline" className="flex-1">
                          <FileText className="h-4 w-4 mr-2" />
                          Docs
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          {/* Export Options */}
          <TabsContent value="export" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="shadow-ocean">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Download className="h-5 w-5 text-accent" />
                    <span>Data Export Formats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {exportFormats.map((format, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div>
                          <h4 className="font-semibold">{format.name}</h4>
                          <p className="text-sm text-muted-foreground">{format.description}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline">{format.size}</Badge>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-wave">
                <CardHeader>
                  <CardTitle>Custom Export Builder</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Data Category</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select data type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="oceanography">Oceanographic Data</SelectItem>
                        <SelectItem value="fisheries">Fisheries Data</SelectItem>
                        <SelectItem value="biodiversity">Biodiversity Data</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Date Range</label>
                    <div className="grid grid-cols-2 gap-2">
                      <Input type="date" />
                      <Input type="date" />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Geographic Area</label>
                    <Input placeholder="Bounding box coordinates..." />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Export Format</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select format" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="csv">CSV</SelectItem>
                        <SelectItem value="json">JSON</SelectItem>
                        <SelectItem value="netcdf">NetCDF</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full bg-gradient-coral hover:opacity-90">
                    <Download className="h-4 w-4 mr-2" />
                    Generate Export
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Documentation */}
          <TabsContent value="docs" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card className="shadow-ocean">
                  <CardHeader>
                    <CardTitle>API Documentation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose max-w-none">
                      <h3>Getting Started</h3>
                      <p className="text-muted-foreground">
                        The Marine Data Platform API provides programmatic access to comprehensive oceanographic, 
                        fisheries, and biodiversity data. All endpoints return JSON responses and support 
                        standard HTTP methods.
                      </p>
                      
                      <h3>Authentication</h3>
                      <p className="text-muted-foreground">
                        API access requires a valid API key. Include your key in the Authorization header:
                      </p>
                      <div className="bg-muted p-3 rounded font-mono text-sm">
                        Authorization: Bearer YOUR_API_KEY
                      </div>

                      <h3>Rate Limits</h3>
                      <p className="text-muted-foreground">
                        Free tier: 1,000 requests/hour<br />
                        Premium tier: 10,000 requests/hour<br />
                        Enterprise: Custom limits
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="shadow-wave">
                  <CardHeader>
                    <CardTitle>Quick Links</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      API Reference
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Code className="h-4 w-4 mr-2" />
                      Code Examples
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Download className="h-4 w-4 mr-2" />
                      SDK Downloads
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Settings className="h-4 w-4 mr-2" />
                      Developer Portal
                    </Button>
                  </CardContent>
                </Card>

                <Card className="shadow-wave bg-gradient-to-br from-primary/10 to-primary/5">
                  <CardHeader>
                    <CardTitle className="text-lg">Support</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Need help with the API? Our team is here to assist.
                    </p>
                    <Button variant="outline" className="w-full">
                      Contact Support
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Research;