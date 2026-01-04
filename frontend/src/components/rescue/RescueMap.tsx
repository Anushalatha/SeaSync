import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Camera } from "lucide-react";
import { useEffect, useRef } from "react";
import { loadGoogleMaps } from "@/lib/maps";

const mockHeatCells = [
  { left: "20%", top: "25%", opacity: 0.35 },
  { left: "45%", top: "50%", opacity: 0.55 },
  { left: "60%", top: "30%", opacity: 0.4 },
  { left: "30%", top: "70%", opacity: 0.6 },
  { left: "68%", top: "65%", opacity: 0.5 },
];

export const RescueMap = () => {
  const mapRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    let map: google.maps.Map | null = null;
    let heatmap: google.maps.visualization.HeatmapLayer | null = null;
    loadGoogleMaps().then((g) => {
      if (!g || !mapRef.current) return;
      map = new g.maps.Map(mapRef.current, {
        center: { lat: 15.3, lng: 73.9 },
        zoom: 5,
        mapTypeId: g.maps.MapTypeId.TERRAIN,
      });

      const points = [
        new g.maps.LatLng(19.076, 72.8777), // Mumbai
        new g.maps.LatLng(15.4909, 73.8278), // Goa
        new g.maps.LatLng(9.9312, 76.2673), // Kochi
        new g.maps.LatLng(13.0827, 80.2707), // Chennai
        new g.maps.LatLng(22.5726, 88.3639), // Kolkata
      ];
      // @ts-ignore
      heatmap = new g.maps.visualization.HeatmapLayer({ data: points, radius: 30 });
      heatmap.setMap(map);
    });
    return () => {
      heatmap?.setMap(null as any);
    };
  }, []);
  return (
    <Card className="shadow-ocean">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="h-5 w-5" />
            <span>Interactive Rescue Map</span>
          </div>
          <Button variant="outline" size="sm">
            <Camera className="h-4 w-4 mr-2" />
            Satellite View
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative h-96 rounded-lg border overflow-hidden">
          <div ref={mapRef} className="absolute inset-0" />
          {/* Mock base map placeholder */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center space-y-2">
              <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground">Map with rescue pins and heatmap (mock)</p>
              <p className="text-sm text-muted-foreground">Hotspots indicate distress density</p>
            </div>
          </div>

          {/* Mock heatmap cells */}
          {mockHeatCells.map((cell, idx) => (
            <div
              key={idx}
              className="absolute w-28 h-28 rounded-full"
              style={{
                left: cell.left,
                top: cell.top,
                background:
                  "radial-gradient(circle, rgba(244,63,94,0.55) 0%, rgba(244,63,94,0.35) 40%, rgba(244,63,94,0.0) 70%)",
                opacity: cell.opacity,
                filter: "blur(8px)",
                transform: "translate(-50%, -50%)",
              }}
            />
          ))}

          {/* Mock legend */}
          <div className="absolute bottom-3 right-3 bg-card/80 backdrop-blur px-3 py-2 rounded-md text-xs border">
            <div className="font-medium mb-1">Heatmap Legend</div>
            <div className="flex items-center space-x-2">
              <span className="inline-block w-4 h-4 rounded-full" style={{
                background: "radial-gradient(circle, rgba(244,63,94,0.6) 0%, rgba(244,63,94,0.0) 80%)"
              }}></span>
              <span className="text-muted-foreground">Higher distress density</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};