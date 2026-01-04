import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const FisheriesFilters = () => {
  return (
    <Card className="shadow-wave">
      <CardContent className="p-4">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium">Species:</label>
            <Select>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Species" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tuna">Tuna</SelectItem>
                <SelectItem value="sardines">Sardines</SelectItem>
                <SelectItem value="mackerel">Mackerel</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium">Region:</label>
            <Select>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="All Regions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="kerala">Kerala Coast</SelectItem>
                <SelectItem value="goa">Goa Waters</SelectItem>
                <SelectItem value="gujarat">Gujarat Coast</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <label className="text-sm font-medium">Season:</label>
            <Select>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Current" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current">Current</SelectItem>
                <SelectItem value="monsoon">Monsoon</SelectItem>
                <SelectItem value="winter">Winter</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button className="bg-gradient-coral hover:opacity-90">
            Update Data
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};