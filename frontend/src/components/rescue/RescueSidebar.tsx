import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageCircle, Upload, Phone } from "lucide-react";
import { identifySpeciesFromImage } from "@/lib/ai";
import { useToast } from "@/components/ui/use-toast";
import { useState } from "react";

export const RescueSidebar = () => {
  const { toast } = useToast();
  const [isIdentifying, setIsIdentifying] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFilePick = async () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*,video/*";
    input.onchange = async () => {
      const file = input.files?.[0] || null;
      setSelectedFile(file);
      if (file) {
        setIsIdentifying(true);
        try {
          const res = await identifySpeciesFromImage(file);
          toast({
            title: `Likely ${res.species} (${Math.round(res.confidence * 100)}%)`,
            description: res.advice.join(" • "),
          });
        } catch (e) {
          toast({ title: "AI identification failed", description: String(e), variant: "destructive" as any });
        } finally {
          setIsIdentifying(false);
        }
      }
    };
    input.click();
  };
  return (
    <div className="space-y-6">
      {/* Report New Case */}
      <Card className="shadow-wave">
        <CardHeader>
          <CardTitle>Report New Case</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Species</label>
            <Input placeholder="e.g., Sea Turtle" />
          </div>
          
          <div>
            <label className="text-sm font-medium mb-2 block">Location</label>
            <Input placeholder="Enter coordinates or address" />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Severity</label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select severity" />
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
            <label className="text-sm font-medium mb-2 block">Description</label>
            <Textarea 
              placeholder="Describe the situation..."
              className="min-h-[80px]"
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Photo/Video</label>
            <Button variant="outline" className="w-full" onClick={handleFilePick} disabled={isIdentifying}>
              <Upload className="h-4 w-4 mr-2" />
              {isIdentifying ? "Identifying..." : selectedFile ? "Re-upload" : "Upload Media"}
            </Button>
            <p className="text-xs text-muted-foreground mt-1">
              AI will identify species and suggest rescue steps
            </p>
          </div>

          <Button className="w-full bg-gradient-coral hover:opacity-90">
            Submit Rescue Report
          </Button>
        </CardContent>
      </Card>

      {/* Live Chat */}
      <Card className="shadow-wave">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MessageCircle className="h-5 w-5" />
            <span>Coordination Chat</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 mb-4 h-40 overflow-y-auto">
            <div className="text-sm">
              <p className="font-medium text-accent">Rescue Team Alpha</p>
              <p className="text-muted-foreground">En route to whale shark location</p>
              <p className="text-xs text-muted-foreground">2 min ago</p>
            </div>
            <div className="text-sm">
              <p className="font-medium text-success">Dr. Marine</p>
              <p className="text-muted-foreground">Equipment ready for extraction</p>
              <p className="text-xs text-muted-foreground">5 min ago</p>
            </div>
          </div>
          <div className="flex space-x-2">
            <Input placeholder="Type message..." className="flex-1" />
            <Button size="sm">
              <MessageCircle className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contacts */}
      <Card className="shadow-wave bg-gradient-to-br from-warning/10 to-warning/5">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-warning">
            <Phone className="h-5 w-5" />
            <span>Emergency Contacts</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button variant="outline" className="w-full justify-start">
            <Phone className="h-4 w-4 mr-2" />
            Coast Guard: +91-1234567890
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Phone className="h-4 w-4 mr-2" />
            Marine Rescue: +91-0987654321
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};