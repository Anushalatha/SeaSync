import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter } from "lucide-react";

export const RescueFilters = () => {
  return (
    <div className="space-y-6">
      <Card className="shadow-wave">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Filter className="h-5 w-5" />
            <span>Filters</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Species</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="All Species" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="whale">Whale</SelectItem>
                <SelectItem value="dolphin">Dolphin</SelectItem>
                <SelectItem value="turtle">Sea Turtle</SelectItem>
                <SelectItem value="shark">Shark</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Severity</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="All Levels" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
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

      <Card className="shadow-wave bg-gradient-to-br from-accent/10 to-accent/5">
        <CardHeader>
          <CardTitle className="text-lg">Today's Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Total Cases</span>
            <Badge variant="secondary">24</Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Active Rescues</span>
            <Badge className="bg-success text-success-foreground">8</Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">Volunteers</span>
            <Badge className="bg-accent text-accent-foreground">56</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};