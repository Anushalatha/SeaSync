import { useState } from "react";
import { RescueFilters } from "@/components/rescue/RescueFilters";
import { RescueMap } from "@/components/rescue/RescueMap";
import { RescueCaseList } from "@/components/rescue/RescueCaseList";
import { RescueSidebar } from "@/components/rescue/RescueSidebar";

const Rescue = () => {
  const [selectedCase, setSelectedCase] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-surface p-6">
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Marine Rescue Network</h1>
          <p className="text-muted-foreground">Real-time coordination for marine rescue operations</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Filters */}
          <div className="lg:col-span-1">
            <RescueFilters />
          </div>

          {/* Main Panel - Map View */}
          <div className="lg:col-span-2 space-y-6">
            <RescueMap />
            <RescueCaseList onCaseSelect={setSelectedCase} />
          </div>

          {/* Right Panel - Case Details */}
          <div className="lg:col-span-1">
            <RescueSidebar />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rescue;