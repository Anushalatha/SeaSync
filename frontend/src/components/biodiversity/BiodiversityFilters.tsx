import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter, Search } from "lucide-react";

export const BiodiversityFilters = () => {
  return (
    <div className="space-y-6">
      <Card className="shadow-wave">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Search & Filter</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search species..." className="pl-10" />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Category</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mammals">Marine Mammals</SelectItem>
                <SelectItem value="fish">Fish</SelectItem>
                <SelectItem value="reptiles">Sea Reptiles</SelectItem>
                <SelectItem value="invertebrates">Invertebrates</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Status</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="pending">Pending Review</SelectItem>
                <SelectItem value="flagged">Flagged</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Location</label>
            <Input placeholder="Enter location..." />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Date Range</label>
            <Input type="date" />
          </div>

          <Button className="w-full bg-gradient-coral hover:opacity-90">
            Apply Filters
          </Button>
        </CardContent>
      </Card>

      <Card className="shadow-wave bg-gradient-to-br from-success/10 to-success/5">
        <CardHeader>
          <CardTitle className="text-lg">Community Stats</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Total Sightings</span>
            <Badge variant="secondary">1,247</Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Verified Reports</span>
            <Badge className="bg-success text-success-foreground">892</Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Active Contributors</span>
            <Badge className="bg-accent text-accent-foreground">156</Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Species Tracked</span>
            <Badge variant="secondary">78</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};